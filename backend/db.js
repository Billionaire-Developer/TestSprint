
const { createClient } = require("@libsql/client");
const crypto = require("crypto");
const { CLASSES } = require("./constants");
const seedBank = require("./seedData");

if (!process.env.TURSO_DATABASE_URL || !process.env.TURSO_AUTH_TOKEN) {
  console.warn(
    "WARNING: TURSO_DATABASE_URL / TURSO_AUTH_TOKEN are not set. " +
      "The app will fail to connect to the database."
  );
}

const client = createClient({
  url: process.env.TURSO_DATABASE_URL,
  authToken: process.env.TURSO_AUTH_TOKEN
});

async function dbRun(sql, args = []) {
  const result = await client.execute({ sql, args });

  return {
    lastInsertRowid: Number(result.lastInsertRowid),
    changes: result.rowsAffected
  };
}

async function dbGet(sql, args = []) {
  const result = await client.execute({ sql, args });
  return result.rows[0];
}

async function dbAll(sql, args = []) {
  const result = await client.execute({ sql, args });
  return result.rows;
}

async function tableColumns(table) {
  const result = await client.execute(`PRAGMA table_info(${table})`);
  return result.rows.map((row) => row.name);
}

// Normalize questions before comparing their content.
function normalizeQuestionRows(rows) {
  return rows.map((row) => ({
    question_text: row.question_text,
    option_a: row.option_a,
    option_b: row.option_b,
    option_c: row.option_c,
    option_d: row.option_d,
    correct_option: row.correct_option,
    marks: row.marks ?? 1
  }));
}

// Generate a hash based on actual question content.
function hashQuestionRows(rows) {
  return crypto
    .createHash("sha256")
    .update(JSON.stringify(normalizeQuestionRows(rows)))
    .digest("hex");
}

async function computeSubjectHash(className, subject) {
  const rows = await dbAll(
    `SELECT question_text, option_a, option_b, option_c, option_d,
            correct_option, marks
     FROM questions
     WHERE class_name = ? AND subject = ?
     ORDER BY id`,
    [className, subject]
  );

  return hashQuestionRows(rows);
}

async function insertQuestionRows(executor, className, subject, rows) {
  for (const row of rows) {
    await executor.execute({
      sql: `INSERT INTO questions (
              subject, class_name, question_text,
              option_a, option_b, option_c, option_d,
              correct_option, marks
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        subject,
        className,
        row.question_text,
        row.option_a,
        row.option_b,
        row.option_c,
        row.option_d,
        row.correct_option,
        row.marks ?? 1
      ]
    });
  }
}

async function refreshQuestionBank(className, subject, rows) {
  const existing = await dbGet(
    `SELECT COUNT(*) AS c
     FROM questions
     WHERE class_name = ? AND subject = ?`,
    [className, subject]
  );

  const existingCount = Number(existing.c);

  if (existingCount === 0) {
    if (rows.length > 0) {
      await insertQuestionRows(client, className, subject, rows);
    }

    console.log(
      `Seeded ${rows.length} questions for ${className} / ${subject}`
    );

    return;
  }

  const existingHash = await computeSubjectHash(className, subject);
  const seedHash = hashQuestionRows(rows);

  if (existingHash === seedHash) {
    console.log(`No changes detected for ${className} / ${subject}`);
    return;
  }

  const transaction = await client.transaction("write");

  try {
    await transaction.execute({
      sql: `DELETE FROM questions
            WHERE class_name = ? AND subject = ?`,
      args: [className, subject]
    });

    await insertQuestionRows(
      transaction,
      className,
      subject,
      rows
    );

    await transaction.commit();

    console.log(
      `Updated ${className} / ${subject}: ` +
        `${existingCount} old questions replaced with ${rows.length} new questions`
    );
  } catch (error) {
    await transaction.rollback();
    throw error;
  }
}

async function initDb() {
  await client.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      question_text TEXT NOT NULL,
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      correct_option TEXT NOT NULL
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS results (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      subject TEXT NOT NULL,
      score INTEGER NOT NULL,
      total_questions INTEGER NOT NULL,
      taken_at TEXT DEFAULT CURRENT_TIMESTAMP,
      version_hash TEXT,
      details_json TEXT,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      class_name TEXT NOT NULL,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await client.execute(`
    CREATE TABLE IF NOT EXISTS videos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      subject TEXT NOT NULL,
      class_name TEXT NOT NULL,
      title TEXT NOT NULL,
      video_url TEXT NOT NULL,
      description TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Add missing user columns.
  const userColumns = await tableColumns("users");

  if (!userColumns.includes("class_name")) {
    await client.execute("ALTER TABLE users ADD COLUMN class_name TEXT");
  }

  if (!userColumns.includes("school_name")) {
    await client.execute("ALTER TABLE users ADD COLUMN school_name TEXT");
  }

  if (!userColumns.includes("phone_number")) {
    await client.execute("ALTER TABLE users ADD COLUMN phone_number TEXT");
  }

  if (!userColumns.includes("is_admin")) {
    await client.execute(
      "ALTER TABLE users ADD COLUMN is_admin INTEGER DEFAULT 0"
    );
  }

  // Add missing result columns.
  const resultColumns = await tableColumns("results");

  if (!resultColumns.includes("version_hash")) {
    await client.execute("ALTER TABLE results ADD COLUMN version_hash TEXT");
  }

  if (!resultColumns.includes("details_json")) {
    await client.execute("ALTER TABLE results ADD COLUMN details_json TEXT");
  }

  if (!resultColumns.includes("class_name")) {
    await client.execute("ALTER TABLE results ADD COLUMN class_name TEXT");
  }

  // Add missing question columns.
  const questionColumns = await tableColumns("questions");

  if (!questionColumns.includes("class_name")) {
    await client.execute("ALTER TABLE questions ADD COLUMN class_name TEXT");
  }

  if (!questionColumns.includes("marks")) {
    await client.execute(
      "ALTER TABLE questions ADD COLUMN marks INTEGER NOT NULL DEFAULT 1"
    );
  }

  // Refresh all question banks for SSS1, SSS2 and SSS3.
  const classesToRefresh = ["SSS1", "SSS2", "SSS3"];

  for (const className of classesToRefresh) {
    const subjectsForClass = seedBank[className] || {};

    for (const [subject, rows] of Object.entries(subjectsForClass)) {
      await refreshQuestionBank(className, subject, rows);
    }
  }

  console.log("Database initialization completed.");
}

module.exports = {
  dbRun,
  dbGet,
  dbAll,
  computeSubjectHash,
  initDb
};
