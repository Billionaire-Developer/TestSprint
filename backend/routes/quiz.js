
const express = require("express");
const { dbGet, dbAll, dbRun, computeSubjectHash } = require("../db");
const { requireAuth } = require("../middleware/auth");

const router = express.Router();

async function getOwnClass(userId) {
  const user = await dbGet("SELECT class_name FROM users WHERE id = ?", [userId]);
  return user ? user.class_name : null;
}

function noClassResponse(res) {
  return res.status(400).json({
    error: "no_class",
    message: "Please select your class first."
  });
}

async function getLatestAttempt(userId, className, subject) {
  return dbGet(
    `SELECT * FROM results
     WHERE user_id = ? AND class_name = ? AND subject = ?
     ORDER BY taken_at DESC LIMIT 1`,
    [userId, className, subject]
  );
}

function getAttemptTotal(details, fallback) {
  if (!Array.isArray(details) || details.length === 0) return fallback;

  return details.reduce(
    (sum, item) => sum + Number(item.marks ?? 0),
    0
  );
}

router.get("/subjects", requireAuth, async (req, res) => {
  try {
    const className = await getOwnClass(req.user.id);
    if (!className) return noClassResponse(res);

    const rows = await dbAll(
      "SELECT DISTINCT subject FROM questions WHERE class_name = ? ORDER BY subject",
      [className]
    );

    res.json({ className, subjects: rows.map((r) => r.subject) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/leaderboard/:subject", requireAuth, async (req, res) => {
  try {
    const { subject } = req.params;
    const className = await getOwnClass(req.user.id);
    if (!className) return noClassResponse(res);

    const rows = await dbAll(
      `SELECT u.username, MAX(r.score) as best_score,
              r.total_questions, r.taken_at
       FROM results r
       JOIN users u ON u.id = r.user_id
       WHERE r.subject = ? AND r.class_name = ?
       GROUP BY r.user_id
       ORDER BY best_score DESC, r.taken_at ASC
       LIMIT 10`,
      [subject, className]
    );

    res.json({ subject, className, leaderboard: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:subject/status", requireAuth, async (req, res) => {
  try {
    const { subject } = req.params;
    const className = await getOwnClass(req.user.id);
    if (!className) return noClassResponse(res);

    const currentHash = await computeSubjectHash(className, subject);
    const lastAttempt = await getLatestAttempt(req.user.id, className, subject);

    const locked = !!lastAttempt && lastAttempt.version_hash === currentHash;

    const details = lastAttempt?.details_json
      ? JSON.parse(lastAttempt.details_json)
      : [];

    res.json({
      locked,
      lastResult: lastAttempt
        ? {
            score: lastAttempt.score,
            total: getAttemptTotal(details, lastAttempt.total_questions),
            totalQuestions: lastAttempt.total_questions,
            taken_at: lastAttempt.taken_at,
            details
          }
        : null
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/:subject", requireAuth, async (req, res) => {
  try {
    const { subject } = req.params;
    const className = await getOwnClass(req.user.id);
    if (!className) return noClassResponse(res);

    const currentHash = await computeSubjectHash(className, subject);
    const lastAttempt = await getLatestAttempt(req.user.id, className, subject);

    if (lastAttempt && lastAttempt.version_hash === currentHash) {
      return res.status(403).json({
        error: "You've already attempted this test. It unlocks again if the questions are updated."
      });
    }

    const questions = await dbAll(
      `SELECT id, subject, question_text,
              option_a, option_b, option_c, option_d, marks
       FROM questions
       WHERE class_name = ? AND subject = ?`,
      [className, subject]
    );

    if (questions.length === 0) {
      return res.status(404).json({
        error: `No questions found for subject "${subject}" in your class`
      });
    }

    res.json({ subject, className, questions });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.post("/:subject/submit", requireAuth, async (req, res) => {
  try {
    const { subject } = req.params;
    const { answers } = req.body;

    const className = await getOwnClass(req.user.id);
    if (!className) return noClassResponse(res);

    if (!Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({ error: "answers array is required" });
    }

    const currentHash = await computeSubjectHash(className, subject);
    const lastAttempt = await getLatestAttempt(req.user.id, className, subject);

    if (lastAttempt && lastAttempt.version_hash === currentHash) {
      return res.status(403).json({
        error: "You've already attempted this test. It unlocks again if the questions are updated."
      });
    }

    const questionRows = await dbAll(
      `SELECT id, question_text, option_a, option_b,
              option_c, option_d, correct_option, marks
       FROM questions
       WHERE class_name = ? AND subject = ?`,
      [className, subject]
    );

    if (questionRows.length === 0) {
      return res.status(404).json({ error: "No questions found." });
    }

    const questionLookup = questionRows.reduce((map, q) => {
      map[q.id] = q;
      return map;
    }, {});

    const totalMarks = questionRows.reduce(
      (sum, q) => sum + Number(q.marks ?? 1),
      0
    );

    let score = 0;

    const details = answers.map((answer) => {
      const question = questionLookup[answer.question_id];

      const isCorrect =
        !!question &&
        question.correct_option === answer.selected_option;

      const marks = question ? Number(question.marks ?? 1) : 0;
      const marksAwarded = isCorrect ? marks : 0;

      score += marksAwarded;

      return {
        question_id: answer.question_id,
        question_text: question ? question.question_text : null,
        options: question
          ? {
              A: question.option_a,
              B: question.option_b,
              C: question.option_c,
              D: question.option_d
            }
          : null,
        selected_option: answer.selected_option,
        correct_option: question ? question.correct_option : null,
        is_correct: isCorrect,
        marks,
        marks_awarded: marksAwarded
      };
    });

    await dbRun(
      `INSERT INTO results (
        user_id, subject, class_name, score,
        total_questions, version_hash, details_json
      )
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        req.user.id,
        subject,
        className,
        score,
        questionRows.length,
        currentHash,
        JSON.stringify(details)
      ]
    );

    res.json({
      score,
      total: totalMarks,
      totalQuestions: questionRows.length,
      percentage: totalMarks > 0
        ? Math.round((score / totalMarks) * 100)
        : 0,
      details
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

router.get("/results/history", requireAuth, async (req, res) => {
  try {
    const rows = await dbAll(
      `SELECT id, subject, score, total_questions, taken_at, details_json
       FROM results
       WHERE user_id = ?
       ORDER BY taken_at DESC`,
      [req.user.id]
    );

    const results = rows.map((row) => {
      const details = row.details_json
        ? JSON.parse(row.details_json)
        : [];

      return {
        id: row.id,
        subject: row.subject,
        score: row.score,
        total: getAttemptTotal(details, row.total_questions),
        total_questions: row.total_questions,
        taken_at: row.taken_at
      };
    });

    res.json({ results });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
