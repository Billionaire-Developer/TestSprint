// Distinct question banks per class. Each class has its own content.
// SSS3 has an expanded 30-question set per subject (WAEC-style exam prep);
// other classes have a starter 5-question set — edit any class/subject
// freely. The seeding logic only inserts questions for a (class, subject)
// pair that has zero rows, so editing this file and restarting only adds
// NEW content, it never overwrites what's already in the database.

module.exports = {
  JSS1: {
    physics: [
      { question_text: "What instrument is used to measure length?", option_a: "Thermometer", option_b: "Ruler", option_c: "Weighing scale", option_d: "Clock", correct_option: "B" },
      { question_text: "Which of these is a unit of length?", option_a: "Kilogram", option_b: "Second", option_c: "Metre", option_d: "Litre", correct_option: "C" },
      { question_text: "What is the process by which water turns into vapor called?", option_a: "Freezing", option_b: "Evaporation", option_c: "Melting", option_d: "Condensation", correct_option: "B" },
      { question_text: "Which simple machine is used to lift heavy objects easily?", option_a: "Lever", option_b: "Wheel", option_c: "Pulley", option_d: "All of the above", correct_option: "D" },
      { question_text: "What do we call a push or pull on an object?", option_a: "Energy", option_b: "Force", option_c: "Mass", option_d: "Weight", correct_option: "B" }
    ],
    math: [
      { question_text: "What is 15 + 27?", option_a: "32", option_b: "42", option_c: "52", option_d: "40", correct_option: "B" },
      { question_text: "What is the place value of 5 in 3521?", option_a: "Tens", option_b: "Hundreds", option_c: "Thousands", option_d: "Units", correct_option: "B" },
      { question_text: "Simplify: 3/4 + 1/4", option_a: "1", option_b: "4/8", option_c: "3/4", option_d: "1/2", correct_option: "A" },
      { question_text: "What is the perimeter of a square with side 5cm?", option_a: "10cm", option_b: "20cm", option_c: "25cm", option_d: "15cm", correct_option: "B" },
      { question_text: "Which number is a prime number?", option_a: "4", option_b: "6", option_c: "7", option_d: "9", correct_option: "C" }
    ],
    chemistry: [
      { question_text: "Matter exists in how many states?", option_a: "2", option_b: "3", option_c: "4", option_d: "5", correct_option: "B" },
      { question_text: "Which of these is an example of a solid?", option_a: "Water", option_b: "Air", option_c: "Wood", option_d: "Oxygen", correct_option: "C" },
      { question_text: "What is the smallest unit of an element called?", option_a: "Molecule", option_b: "Atom", option_c: "Compound", option_d: "Mixture", correct_option: "B" },
      { question_text: "Which gas do we breathe in for survival?", option_a: "Carbon dioxide", option_b: "Nitrogen", option_c: "Oxygen", option_d: "Hydrogen", correct_option: "C" },
      { question_text: "Mixing sand and water is an example of?", option_a: "Compound", option_b: "Element", option_c: "Mixture", option_d: "Solution", correct_option: "C" }
    ],
    biology: [
      { question_text: "Which of these is a living thing?", option_a: "Stone", option_b: "Plant", option_c: "Water", option_d: "Air", correct_option: "B" },
      { question_text: "What is the basic unit of life?", option_a: "Tissue", option_b: "Cell", option_c: "Organ", option_d: "Atom", correct_option: "B" },
      { question_text: "Which part of the plant makes food?", option_a: "Root", option_b: "Stem", option_c: "Leaf", option_d: "Flower", correct_option: "C" },
      { question_text: "Which of these is NOT a characteristic of living things?", option_a: "Growth", option_b: "Reproduction", option_c: "Melting", option_d: "Respiration", correct_option: "C" },
      { question_text: "Animals that eat only plants are called?", option_a: "Carnivores", option_b: "Herbivores", option_c: "Omnivores", option_d: "Predators", correct_option: "B" }
    ]
  },
  JSS2: {
    physics: [
      { question_text: "What is the SI unit of mass?", option_a: "Newton", option_b: "Kilogram", option_c: "Metre", option_d: "Second", correct_option: "B" },
      { question_text: "Heat moves from a hotter body to a colder body by which processes?", option_a: "Conduction, convection, radiation", option_b: "Only conduction", option_c: "Only radiation", option_d: "None of these", correct_option: "A" },
      { question_text: "Which of these is a good conductor of heat?", option_a: "Wood", option_b: "Plastic", option_c: "Metal", option_d: "Rubber", correct_option: "C" },
      { question_text: "Sound cannot travel through?", option_a: "Water", option_b: "Air", option_c: "Vacuum", option_d: "Steel", correct_option: "C" },
      { question_text: "What is the unit for measuring temperature?", option_a: "Newton", option_b: "Celsius", option_c: "Metre", option_d: "Joule", correct_option: "B" }
    ],
    math: [
      { question_text: "Solve for x: 2x + 4 = 12", option_a: "2", option_b: "4", option_c: "6", option_d: "8", correct_option: "B" },
      { question_text: "What is the LCM of 4 and 6?", option_a: "8", option_b: "12", option_c: "24", option_d: "10", correct_option: "B" },
      { question_text: "Convert 0.75 to a fraction", option_a: "3/4", option_b: "1/2", option_c: "2/3", option_d: "7/10", correct_option: "A" },
      { question_text: "What is the area of a rectangle with length 8cm and width 3cm?", option_a: "11cm²", option_b: "24cm²", option_c: "22cm²", option_d: "21cm²", correct_option: "B" },
      { question_text: "What is 40% of 150?", option_a: "40", option_b: "60", option_c: "50", option_d: "45", correct_option: "B" }
    ],
    chemistry: [
      { question_text: "Which of these is a chemical change?", option_a: "Melting ice", option_b: "Boiling water", option_c: "Rusting of iron", option_d: "Cutting paper", correct_option: "C" },
      { question_text: "What is the chemical formula for water?", option_a: "CO2", option_b: "H2O", option_c: "O2", option_d: "NaCl", correct_option: "B" },
      { question_text: "Which particle in an atom carries a negative charge?", option_a: "Proton", option_b: "Neutron", option_c: "Electron", option_d: "Nucleus", correct_option: "C" },
      { question_text: "What do we call a substance that speeds up a reaction without being consumed?", option_a: "Reactant", option_b: "Catalyst", option_c: "Product", option_d: "Solvent", correct_option: "B" },
      { question_text: "Which of these is an acid?", option_a: "Sodium hydroxide", option_b: "Vinegar", option_c: "Baking soda", option_d: "Soap", correct_option: "B" }
    ],
    biology: [
      { question_text: "Which organ pumps blood around the body?", option_a: "Lungs", option_b: "Liver", option_c: "Heart", option_d: "Kidney", correct_option: "C" },
      { question_text: "Photosynthesis takes place in which part of the plant cell?", option_a: "Nucleus", option_b: "Chloroplast", option_c: "Mitochondria", option_d: "Cell wall", correct_option: "B" },
      { question_text: "Which of these is an example of asexual reproduction?", option_a: "Budding", option_b: "Fertilization", option_c: "Pollination", option_d: "Mating", correct_option: "A" },
      { question_text: "The process of breaking down food into simpler substances is called?", option_a: "Respiration", option_b: "Digestion", option_c: "Excretion", option_d: "Circulation", correct_option: "B" },
      { question_text: "Which blood cells help fight infection?", option_a: "Red blood cells", option_b: "White blood cells", option_c: "Platelets", option_d: "Plasma", correct_option: "B" }
    ]
  },
  JSS3: {
    physics: [
      { question_text: "What is the formula for calculating speed?", option_a: "Speed = Distance x Time", option_b: "Speed = Distance / Time", option_c: "Speed = Time / Distance", option_d: "Speed = Mass x Distance", correct_option: "B" },
      { question_text: "Which law states that energy cannot be created or destroyed?", option_a: "Newton's Law", option_b: "Law of Conservation of Energy", option_c: "Ohm's Law", option_d: "Law of Gravity", correct_option: "B" },
      { question_text: "What is the unit for electric current?", option_a: "Volt", option_b: "Ampere", option_c: "Ohm", option_d: "Watt", correct_option: "B" },
      { question_text: "Which of these is a renewable source of energy?", option_a: "Coal", option_b: "Solar", option_c: "Petroleum", option_d: "Natural gas", correct_option: "B" },
      { question_text: "What causes an object to float on water?", option_a: "Gravity", option_b: "Density", option_c: "Upthrust", option_d: "Friction", correct_option: "C" }
    ],
    math: [
      { question_text: "What is the square of 12?", option_a: "24", option_b: "144", option_c: "122", option_d: "112", correct_option: "B" },
      { question_text: "Simplify: 5(x + 2)", option_a: "5x + 2", option_b: "5x + 10", option_c: "x + 10", option_d: "5x + 7", correct_option: "B" },
      { question_text: "What is the value of π to 2 decimal places?", option_a: "3.12", option_b: "3.14", option_c: "3.41", option_d: "3.16", correct_option: "B" },
      { question_text: "Find the median of: 3, 7, 9, 12, 15", option_a: "9", option_b: "7", option_c: "12", option_d: "10", correct_option: "A" },
      { question_text: "What is 2³ x 2²?", option_a: "16", option_b: "32", option_c: "64", option_d: "8", correct_option: "B" }
    ],
    chemistry: [
      { question_text: "Which of these is a metal?", option_a: "Sulphur", option_b: "Oxygen", option_c: "Iron", option_d: "Chlorine", correct_option: "C" },
      { question_text: "What is the pH of a neutral solution?", option_a: "0", option_b: "7", option_c: "14", option_d: "10", correct_option: "B" },
      { question_text: "Which gas is produced when a metal reacts with acid?", option_a: "Oxygen", option_b: "Hydrogen", option_c: "Nitrogen", option_d: "Carbon dioxide", correct_option: "B" },
      { question_text: "What is the process of separating a solid from a liquid called?", option_a: "Evaporation", option_b: "Filtration", option_c: "Distillation", option_d: "Decantation", correct_option: "B" },
      { question_text: "Which of these elements is a noble gas?", option_a: "Helium", option_b: "Sodium", option_c: "Iron", option_d: "Carbon", correct_option: "A" }
    ],
    biology: [
      { question_text: "What is the powerhouse of the cell?", option_a: "Nucleus", option_b: "Mitochondria", option_c: "Ribosome", option_d: "Cell membrane", correct_option: "B" },
      { question_text: "Which of these diseases is caused by a virus?", option_a: "Malaria", option_b: "Cholera", option_c: "Measles", option_d: "Typhoid", correct_option: "C" },
      { question_text: "What is the male reproductive cell called?", option_a: "Egg", option_b: "Sperm", option_c: "Zygote", option_d: "Ovary", correct_option: "B" },
      { question_text: "Which system in the body is responsible for transporting oxygen?", option_a: "Digestive system", option_b: "Respiratory system", option_c: "Excretory system", option_d: "Skeletal system", correct_option: "B" },
      { question_text: "What is the study of heredity called?", option_a: "Ecology", option_b: "Genetics", option_c: "Taxonomy", option_d: "Physiology", correct_option: "B" }
    ]
  },
  SSS1: {
    physics: [
      { question_text: "What is the SI unit of force?", option_a: "Joule", option_b: "Newton", option_c: "Watt", option_d: "Pascal", correct_option: "B" },
      { question_text: "What is the acceleration due to gravity on Earth (approx.)?", option_a: "9.8 m/s²", option_b: "6.6 m/s²", option_c: "3.2 m/s²", option_d: "12.4 m/s²", correct_option: "A" },
      { question_text: "Which law states 'for every action there is an equal and opposite reaction'?", option_a: "Newton's First Law", option_b: "Newton's Second Law", option_c: "Newton's Third Law", option_d: "Law of Conservation of Energy", correct_option: "C" },
      { question_text: "What type of energy is stored in a stretched rubber band?", option_a: "Kinetic", option_b: "Potential", option_c: "Thermal", option_d: "Chemical", correct_option: "B" },
      { question_text: "What is the speed of light in a vacuum (approx.)?", option_a: "3 x 10^5 m/s", option_b: "3 x 10^6 m/s", option_c: "3 x 10^8 m/s", option_d: "3 x 10^10 m/s", correct_option: "C" }
    ],
    math: [
      { question_text: "Evaluate: (-18) + 24 ÷ (-6) × 3.", option_a: "-30", option_b: "-6", option_c: "-12", option_d: "-12", correct_option: "A", marks: 2 },
      { question_text: "Convert 231 in base four to base ten.", option_a: "41", option_b: "45", option_c: "39", option_d: "37", correct_option: "A", marks: 2 },
      { question_text: "Convert 0.625 in base ten to base two.", option_a: "0.101", option_b: "0.110", option_c: "0.011", option_d: "0.111", correct_option: "A", marks: 2 },
      { question_text: "Convert 11011 in base two to base eight.", option_a: "31", option_b: "32", option_c: "33", option_d: "35", correct_option: "C", marks: 2 },
      { question_text: "Evaluate 132₄ + 23₄, expressing your answer in base four.", option_a: "211₄", option_b: "201₄", option_c: "221₄", option_d: "203₄", correct_option: "A", marks: 2 },
      { question_text: "Find the remainder when 157 is divided by 12.", option_a: "11", option_b: "12", option_c: "13", option_d: "10", correct_option: "A", marks: 2 },
      { question_text: "Evaluate 7 + 9 modulo 8.", option_a: "0", option_b: "1", option_c: "2", option_d: "3", correct_option: "A", marks: 2 },
      { question_text: "Express 0.0000846 in standard form.", option_a: "8.46 × 10⁻⁵", option_b: "8.46 × 10⁻⁴", option_c: "84.6 × 10⁻⁵", option_d: "0.846 × 10⁻⁴", correct_option: "A", marks: 2 },
      { question_text: "Simplify (3⁵ × 3⁻²) ÷ 3.", option_a: "3", option_b: "9", option_c: "27", option_d: "81", correct_option: "B", marks: 2 },
      { question_text: "Evaluate 16 raised to the power 3/4.", option_a: "4", option_b: "6", option_c: "8", option_d: "12", correct_option: "C", marks: 2 },
      { question_text: "A computer adds the binary numbers 1011₂ and 1101₂. What is the result in base two?", option_a: "11000₂", option_b: "10110₂", option_c: "11100₂", option_d: "11010₂", correct_option: "A", marks: 4 },
      { question_text: "Using logarithms, evaluate (23.4 × 5.62) ÷ 3.18, correct to three significant figures.", option_a: "41.3", option_b: "41.4", option_c: "41.5", option_d: "42.3", correct_option: "C", marks: 4 },
      { question_text: "Given log₁₀2 = 0.3010 and log₁₀3 = 0.4771, find log₁₀72.", option_a: "1.8572", option_b: "1.7562", option_c: "1.9543", option_d: "1.4771", correct_option: "A", marks: 4 },
      { question_text: "The cost of hiring a machine varies directly as the number of hours and inversely as the number of machines hired. If hiring 4 machines for 6 hours costs ₦48,000, calculate the cost of hiring 6 machines for 9 hours.", option_a: "₦48,000", option_b: "₦96,000", option_c: "₦64,000", option_d: "₦72,000", correct_option: "C", marks: 4 },
      { question_text: "The volume of a cylinder is V = πr²h. Find h when V = 616 cm³, r = 7 cm and π = 22/7.", option_a: "3 cm", option_b: "4 cm", option_c: "5 cm", option_d: "6 cm", correct_option: "B", marks: 4 }
    ],
    chemistry: [
      { question_text: "What is the chemical symbol for Sodium?", option_a: "So", option_b: "S", option_c: "Na", option_d: "Sd", correct_option: "C" },
      { question_text: "What is the pH of pure water at 25°C?", option_a: "0", option_b: "7", option_c: "10", option_d: "14", correct_option: "B" },
      { question_text: "Which gas is most abundant in Earth's atmosphere?", option_a: "Oxygen", option_b: "Carbon dioxide", option_c: "Nitrogen", option_d: "Hydrogen", correct_option: "C" },
      { question_text: "What is the atomic number of Carbon?", option_a: "6", option_b: "8", option_c: "12", option_d: "14", correct_option: "A" },
      { question_text: "What type of bond involves the sharing of electron pairs?", option_a: "Ionic bond", option_b: "Covalent bond", option_c: "Metallic bond", option_d: "Hydrogen bond", correct_option: "B" }
    ],
    biology: [
      { question_text: "What is the basic unit of life?", option_a: "Tissue", option_b: "Organ", option_c: "Cell", option_d: "Molecule", correct_option: "C" },
      { question_text: "Which organelle is known as the powerhouse of the cell?", option_a: "Nucleus", option_b: "Ribosome", option_c: "Mitochondria", option_d: "Golgi apparatus", correct_option: "C" },
      { question_text: "What process do plants use to make their own food?", option_a: "Respiration", option_b: "Photosynthesis", option_c: "Fermentation", option_d: "Digestion", correct_option: "B" },
      { question_text: "What is the main function of red blood cells?", option_a: "Fight infection", option_b: "Clot blood", option_c: "Carry oxygen", option_d: "Digest food", correct_option: "C" },
      { question_text: "Which molecule carries genetic information in most living organisms?", option_a: "RNA", option_b: "DNA", option_c: "ATP", option_d: "Protein", correct_option: "B" }
    ]
  },
  SSS2: {
    physics: [
      { question_text: "A student walks 12 m east and then 5 m west. What is the total distance travelled?", option_a: "7 m", option_b: "17 m", option_c: "12 m", option_d: "5 m", correct_option: "B", marks: 2 },
      { question_text: "Using the same journey, what is the student's displacement?", option_a: "17 m east", option_b: "7 m east", option_c: "7 m west", option_d: "12 m east", correct_option: "B", marks: 2 },
      { question_text: "Which of the following is a scalar quantity?", option_a: "Velocity", option_b: "Acceleration", option_c: "Displacement", option_d: "Distance", correct_option: "D", marks: 2 },
      { question_text: "A body starts from rest and accelerates uniformly at 3 m/s² for 4 seconds. Find its final velocity.", option_a: "7 m/s", option_b: "12 m/s", option_c: "15 m/s", option_d: "24 m/s", correct_option: "B", marks: 2 },
      { question_text: "A stone is dropped from rest. Taking g = 10 m/s², how far does it fall in 3 seconds?", option_a: "15 m", option_b: "30 m", option_c: "45 m", option_d: "90 m", correct_option: "C", marks: 2 },
      { question_text: "A projectile is launched horizontally. Which component of its velocity remains constant when air resistance is neglected?", option_a: "Vertical component", option_b: "Horizontal component", option_c: "Both components", option_d: "Neither component", correct_option: "B", marks: 2 },
      { question_text: "According to Newton's second law, the acceleration of a body is directly proportional to its:", option_a: "Mass", option_b: "Momentum", option_c: "Resultant force", option_d: "Weight only", correct_option: "C", marks: 2 },
      { question_text: "The momentum of a body is the product of its:", option_a: "Mass and acceleration", option_b: "Mass and velocity", option_c: "Force and time", option_d: "Weight and distance", correct_option: "B", marks: 2 },
      { question_text: "The turning effect of a force about a pivot is called:", option_a: "Impulse", option_b: "Moment", option_c: "Momentum", option_d: "Pressure", correct_option: "B", marks: 2 },
      { question_text: "The centre of gravity of a uniform circular disc is located at its:", option_a: "Edge", option_b: "Centre", option_c: "Upper surface", option_d: "Lowest point", correct_option: "B", marks: 2 },
      { question_text: "A body of mass 4 kg moving at 5 m/s collides with a stationary body of mass 6 kg. If they move together after collision, calculate their common velocity.", option_a: "1 m/s", option_b: "2 m/s", option_c: "3 m/s", option_d: "4 m/s", correct_option: "B", marks: 4 },
      { question_text: "A projectile is fired at 20 m/s at an angle of 30° to the horizontal. Calculate its horizontal range if g = 10 m/s². Use sin 60° = 0.866.", option_a: "17.32 m", option_b: "34.64 m", option_c: "40.00 m", option_d: "69.28 m", correct_option: "B", marks: 4 },
      { question_text: "A force of 20 N stretches a spring by 0.05 m. Calculate the spring constant.", option_a: "100 N/m", option_b: "200 N/m", option_c: "400 N/m", option_d: "500 N/m", correct_option: "C", marks: 4 },
      { question_text: "A simple pendulum makes 40 complete oscillations in 80 seconds. Calculate its period and frequency respectively.", option_a: "2 s and 0.5 Hz", option_b: "0.5 s and 2 Hz", option_c: "4 s and 0.25 Hz", option_d: "1 s and 1 Hz", correct_option: "A", marks: 4 },
      { question_text: "A machine has a mechanical advantage of 5 and an efficiency of 80%. Calculate its velocity ratio.", option_a: "4", option_b: "5", option_c: "6.25", option_d: "8", correct_option: "C", marks: 4 }
    ],
    math: [
      { question_text: "Evaluate log₁₀1000 + log₁₀0.01.", option_a: "1", option_b: "2", option_c: "3", option_d: "4", correct_option: "A", marks: 2 },
      { question_text: "Express 0.0005678 in standard form.", option_a: "5.678 × 10⁻⁴", option_b: "5.678 × 10⁻⁵", option_c: "56.78 × 10⁻⁴", option_d: "0.5678 × 10⁻³", correct_option: "A", marks: 2 },
      { question_text: "A measurement is 48.6 cm correct to the nearest 0.1 cm. What is the maximum possible absolute error?", option_a: "0.1 cm", option_b: "0.05 cm", option_c: "0.5 cm", option_d: "0.01 cm", correct_option: "B", marks: 2 },
      { question_text: "Find the fifth term of the arithmetic progression 7, 11, 15, 19, ...", option_a: "21", option_b: "23", option_c: "25", option_d: "27", correct_option: "C", marks: 2 },
      { question_text: "Find the common ratio of the geometric progression 81, 27, 9, 3, ...", option_a: "3", option_b: "1/3", option_c: "−3", option_d: "−1/3", correct_option: "B", marks: 2 },
      { question_text: "If the roots of x² − 7x + 10 = 0 are α and β, find α + β.", option_a: "10", option_b: "7", option_c: "−7", option_d: "−10", correct_option: "B", marks: 2 },
      { question_text: "Solve simultaneously: x + y = 9 and x − y = 3. Find x.", option_a: "3", option_b: "4", option_c: "6", option_d: "9", correct_option: "C", marks: 2 },
      { question_text: "Find the gradient of the straight line passing through (2, 3) and (6, 11).", option_a: "1", option_b: "2", option_c: "3", option_d: "4", correct_option: "B", marks: 2 },
      { question_text: "Find the sum of the first 5 terms of the arithmetic progression 3, 7, 11, 15, ...", option_a: "45", option_b: "50", option_c: "55", option_d: "60", correct_option: "C", marks: 2 },
      { question_text: "Find the geometric mean between 4 and 36.", option_a: "10", option_b: "12", option_c: "16", option_d: "20", correct_option: "B", marks: 2 },
      { question_text: "The sum of the first n terms of an arithmetic progression is Sₙ = n/2[2a + (n − 1)d]. Find the sum of the first 20 terms when the first term is 5 and the common difference is 3.", option_a: "620", option_b: "650", option_c: "670", option_d: "700", correct_option: "C", marks: 4 },
      { question_text: "The third term of a geometric progression is 12 and the sixth term is 96. If the common ratio is positive, find the first term.", option_a: "3", option_b: "4", option_c: "6", option_d: "8", correct_option: "A", marks: 4 },
      { question_text: "A rectangle has a length that is 3 cm greater than its width. Its area is 40 cm². Find its width.", option_a: "4 cm", option_b: "5 cm", option_c: "6 cm", option_d: "8 cm", correct_option: "A", marks: 4 },
      { question_text: "Solve simultaneously: 2x + 3y = 13 and 3x − 2y = 0. Find the value of x.", option_a: "2", option_b: "3", option_c: "4", option_d: "5", correct_option: "A", marks: 2 },
      { question_text: "The equation of a curve is y = x² − 4x + 3. Find the gradient of the curve at x = 3.", option_a: "1", option_b: "2", option_c: "3", option_d: "4", correct_option: "B", marks: 4 }
    ],
    chemistry: [
      {
        question_text: "Who is credited with developing the periodic table based on the arrangement of elements according to their properties and atomic masses?",
        option_a: "John Dalton",
        option_b: "Dmitri Mendeleev",
        option_c: "J.J. Thomson",
        option_d: "Ernest Rutherford",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "The modern periodic law states that the properties of elements are periodic functions of their:",
        option_a: "Atomic masses",
        option_b: "Neutron numbers",
        option_c: "Atomic numbers",
        option_d: "Mass numbers",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "Across a period from left to right in the periodic table, atomic radius generally:",
        option_a: "Increases",
        option_b: "Decreases",
        option_c: "Remains constant",
        option_d: "First increases and then remains constant",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "Which of the following elements belongs to Group 17 of the periodic table?",
        option_a: "Sodium",
        option_b: "Calcium",
        option_c: "Chlorine",
        option_d: "Neon",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "Oxidation can be defined as the:",
        option_a: "Gain of electrons",
        option_b: "Loss of electrons",
        option_c: "Gain of neutrons",
        option_d: "Loss of protons",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "In the reaction Zn + CuSO₄ → ZnSO₄ + Cu, the substance that is reduced is:",
        option_a: "Zinc",
        option_b: "Zinc sulphate",
        option_c: "Copper(II) ions",
        option_d: "Sulphate ions",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "An oxidizing agent is a substance that:",
        option_a: "Loses electrons and is oxidized",
        option_b: "Gains electrons and is reduced",
        option_c: "Donates protons only",
        option_d: "Does not participate in redox reactions",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "According to ionic theory, an electrolyte conducts electricity because it contains:",
        option_a: "Free electrons only",
        option_b: "Neutral molecules only",
        option_c: "Mobile ions",
        option_d: "Protons only",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "During the electrolysis of molten sodium chloride, the product formed at the cathode is:",
        option_a: "Chlorine gas",
        option_b: "Oxygen gas",
        option_c: "Sodium metal",
        option_d: "Hydrogen gas",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "A simple electrochemical cell converts:",
        option_a: "Electrical energy into heat energy only",
        option_b: "Chemical energy into electrical energy",
        option_c: "Light energy into chemical energy",
        option_d: "Mechanical energy into nuclear energy",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "Balance the following redox equation in acidic medium: MnO₄⁻ + Fe²⁺ → Mn²⁺ + Fe³⁺. What is the coefficient of Fe²⁺ in the balanced equation?",
        option_a: "2",
        option_b: "3",
        option_c: "5",
        option_d: "8",
        correct_option: "C",
        marks: 4
      },
      {
        question_text: "The standard electrode potentials of two half-cells are E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V. Calculate the standard cell potential for a zinc-copper cell.",
        option_a: "−1.10 V",
        option_b: "+0.42 V",
        option_c: "+1.10 V",
        option_d: "−0.42 V",
        correct_option: "C",
        marks: 4
      },
      {
        question_text: "During the electrolysis of aqueous copper(II) sulphate using inert electrodes, which substances are produced at the cathode and anode respectively?",
        option_a: "Hydrogen and chlorine",
        option_b: "Copper and oxygen",
        option_c: "Copper and hydrogen",
        option_d: "Oxygen and copper",
        correct_option: "B",
        marks: 4
      },
      {
        question_text: "According to Faraday's first law of electrolysis, the mass of a substance deposited during electrolysis is directly proportional to the:",
        option_a: "Resistance of the electrolyte",
        option_b: "Time only",
        option_c: "Quantity of electricity passed",
        option_d: "Temperature of the electrolyte",
        correct_option: "C",
        marks: 4
      },
      {
        question_text: "A current of 2 A is passed through an electrolyte for 30 minutes. Calculate the quantity of electricity transferred.",
        option_a: "60 C",
        option_b: "600 C",
        option_c: "1,800 C",
        option_d: "3,600 C",
        correct_option: "D",
        marks: 4
      }
    ],
    biology: [
      {
        question_text: "Which of the following factors is most likely to limit the distribution of freshwater organisms in a pond?",
        option_a: "Availability of dissolved oxygen",
        option_b: "Colour of the surrounding buildings",
        option_c: "Number of roads around the pond",
        option_d: "Distance from the nearest town",
        correct_option: "A",
        marks: 2
      },
      {
        question_text: "Organisms such as plankton are important in aquatic ecosystems because they:",
        option_a: "Prevent all forms of water pollution",
        option_b: "Form an important part of aquatic food chains",
        option_c: "Remove all dissolved salts from water",
        option_d: "Prevent sunlight from entering the water",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "Which adaptation enables many aquatic plants to float on the surface of water?",
        option_a: "Extensive root hairs",
        option_b: "Thick, woody stems",
        option_c: "Large air spaces in their tissues",
        option_d: "Deeply penetrating roots",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "Which of these environmental factors has a major influence on the distribution of organisms in terrestrial habitats?",
        option_a: "Soil moisture",
        option_b: "Water salinity alone",
        option_c: "Water current",
        option_d: "Tidal movement",
        correct_option: "A",
        marks: 2
      },
      {
        question_text: "The presence of a thick waxy cuticle and reduced leaves in desert plants mainly helps to:",
        option_a: "Increase water absorption from the atmosphere",
        option_b: "Reduce water loss through transpiration",
        option_c: "Increase the rate of mineral absorption",
        option_d: "Attract more pollinating insects",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "Which of the following methods is most suitable for preserving fish for a relatively long period without refrigeration?",
        option_a: "Soaking in ordinary water",
        option_b: "Leaving it exposed to humid air",
        option_c: "Smoking and drying",
        option_d: "Keeping it in an open container",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "Which combination of factors is essential for successful crop production?",
        option_a: "Light, water, suitable temperature and mineral nutrients",
        option_b: "Darkness, salt water and low oxygen",
        option_c: "Carbon monoxide, smoke and excessive heat",
        option_d: "Wind, plastic materials and petroleum",
        correct_option: "A",
        marks: 2
      },
      {
        question_text: "During the carbon cycle, green plants remove carbon dioxide from the atmosphere through:",
        option_a: "Respiration",
        option_b: "Transpiration",
        option_c: "Photosynthesis",
        option_d: "Excretion",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "Which group of organisms plays a major role in returning nitrogen compounds to the soil through decomposition?",
        option_a: "Green plants",
        option_b: "Fungi and bacteria",
        option_c: "Herbivorous animals",
        option_d: "Insect pollinators",
        correct_option: "B",
        marks: 2
      },
      {
        question_text: "The main ecological importance of decomposers is that they:",
        option_a: "Convert all organic matter into oxygen",
        option_b: "Prevent plants from absorbing minerals",
        option_c: "Break down dead organisms and release nutrients",
        option_d: "Remove sunlight from the ecosystem",
        correct_option: "C",
        marks: 2
      },
      {
        question_text: "A lake receives excessive quantities of fertiliser washed from nearby farms. After some time, the water develops dense algal growth, followed by the death of many fish. Which process best explains this occurrence?",
        option_a: "Biological magnification",
        option_b: "Eutrophication",
        option_c: "Desertification",
        option_d: "Afforestation",
        correct_option: "B",
        marks: 4
      },
      {
        question_text: "Industrial waste containing mercury is discharged into a river. Small aquatic organisms absorb the mercury, which then becomes increasingly concentrated in larger fish. This phenomenon is known as:",
        option_a: "Nitrogen fixation",
        option_b: "Biological magnification",
        option_c: "Food preservation",
        option_d: "Ecological succession",
        correct_option: "B",
        marks: 4
      },
      {
        question_text: "A community establishes a protected forest, prohibits illegal hunting and replants trees in degraded areas. The major purpose of these activities is to:",
        option_a: "Increase the rate of soil erosion",
        option_b: "Reduce the number of natural habitats",
        option_c: "Conserve biodiversity and maintain ecological balance",
        option_d: "Encourage the extinction of endangered species",
        correct_option: "C",
        marks: 4
      },
      {
        question_text: "A particular species of fish survives only within a certain range of water temperature. Outside this range, its growth and reproduction decline. This illustrates the concept of:",
        option_a: "Ecological tolerance",
        option_b: "Food preservation",
        option_c: "Nutrient decomposition",
        option_d: "Artificial selection",
        correct_option: "A",
        marks: 4
      },
      {
        question_text: "A desert animal is active mainly at night, spends the day in a burrow and produces highly concentrated urine. These features are examples of adaptations that help it to:",
        option_a: "Increase its exposure to sunlight",
        option_b: "Conserve water and avoid excessive heat",
        option_c: "Increase its rate of water loss",
        option_d: "Maintain a permanently low body temperature",
        correct_option: "B",
        marks: 4
      }
        ],
  },
  SSS3: {

    physics: [
      {
        question_text: "Which electromagnetic wave has the longest wavelength?",
        option_a: "Gamma rays",
        option_b: "X-rays",
        option_c: "Radio waves",
        option_d: "Ultraviolet rays",
        correct_option: "C",
        marks: 1
      },
      {
        question_text: "The force of gravitational attraction between two masses is directly proportional to their:",
        option_a: "Sum",
        option_b: "Product",
        option_c: "Difference",
        option_d: "Average",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "The SI unit of gravitational potential is:",
        option_a: "N/kg",
        option_b: "J/kg",
        option_c: "N/m",
        option_d: "J/m",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "According to Coulomb's law, the electrostatic force between two point charges varies inversely as the:",
        option_a: "Distance",
        option_b: "Square of the distance",
        option_c: "Cube of the distance",
        option_d: "Product of the charges",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "The SI unit of capacitance is:",
        option_a: "Ohm",
        option_b: "Volt",
        option_c: "Farad",
        option_d: "Coulomb",
        correct_option: "C",
        marks: 1
      },
      {
        question_text: "Which of the following is a secondary cell?",
        option_a: "Simple voltaic cell",
        option_b: "Dry Leclanché cell",
        option_c: "Lead-acid accumulator",
        option_d: "Daniell cell",
        correct_option: "C",
        marks: 1
      },
      {
        question_text: "During electrolysis, positive ions move towards the:",
        option_a: "Anode",
        option_b: "Cathode",
        option_c: "Electrolyte surface",
        option_d: "Power source",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "The SI unit of electrical resistivity is:",
        option_a: "Ω",
        option_b: "Ωm",
        option_c: "Ω/m",
        option_d: "S/m",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "The direction of force on a current-carrying conductor in a magnetic field is determined by:",
        option_a: "Fleming's right-hand rule",
        option_b: "Fleming's left-hand rule",
        option_c: "Lenz's law",
        option_d: "Ohm's law",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "An electric generator operates on the principle of:",
        option_a: "Electrolysis",
        option_b: "Electromagnetic induction",
        option_c: "Thermal expansion",
        option_d: "Electrostatic attraction",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "Two point charges of 2 μC and 3 μC are separated by a distance of 0.3 m in air. Calculate the electrostatic force between them. Take k = 9 × 10⁹ Nm²/C².",
        option_a: "0.06 N",
        option_b: "0.2 N",
        option_c: "0.6 N",
        option_d: "6.0 N",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "A capacitor of capacitance 20 μF is connected to a 3 V supply. Calculate the charge stored.",
        option_a: "6 μC",
        option_b: "20 μC",
        option_c: "60 μC",
        option_d: "600 μC",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "A wire of length 2 m and cross-sectional area 4 × 10⁻⁶ m² has a resistance of 5 Ω. Calculate its resistivity.",
        option_a: "1 × 10⁻⁵ Ωm",
        option_b: "2 × 10⁻⁵ Ωm",
        option_c: "4 × 10⁻⁵ Ωm",
        option_d: "5 × 10⁻⁵ Ωm",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "A current of 2 A flows through a solution for 30 minutes. Calculate the mass of silver deposited if the electrochemical equivalent of silver is 0.0003 g/C.",
        option_a: "0.36 g",
        option_b: "0.72 g",
        option_c: "1.08 g",
        option_d: "2.16 g",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "A transformer has 1,000 turns in its primary coil and 200 turns in its secondary coil. If the primary voltage is 240 V, calculate the secondary voltage.",
        option_a: "24 V",
        option_b: "48 V",
        option_c: "120 V",
        option_d: "480 V",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "A body of mass 5 kg is lifted vertically through a height of 4 m. Calculate the gain in gravitational potential energy. Take g = 10 m/s².",
        option_a: "50 J",
        option_b: "100 J",
        option_c: "200 J",
        option_d: "400 J",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "A cell of emf 12 V and internal resistance 1 Ω supplies a current of 2 A. Calculate its terminal potential difference.",
        option_a: "8 V",
        option_b: "10 V",
        option_c: "12 V",
        option_d: "14 V",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "A coil of 200 turns experiences a change in magnetic flux of 0.04 Wb in 0.2 seconds. Calculate the magnitude of the induced emf.",
        option_a: "20 V",
        option_b: "40 V",
        option_c: "60 V",
        option_d: "80 V",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "A transformer has an input power of 500 W and an output power of 400 W. Calculate its efficiency.",
        option_a: "60%",
        option_b: "70%",
        option_c: "80%",
        option_d: "90%",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "A galvanometer has a resistance of 50 Ω and gives full-scale deflection at 2 mA. Calculate the resistance required in series to convert it into a 10 V voltmeter.",
        option_a: "450 Ω",
        option_b: "950 Ω",
        option_c: "4,950 Ω",
        option_d: "5,000 Ω",
        correct_option: "C",
        marks: 3
      }
    ],

    
    math: [
      {
        question_text: "Simplify: (2³ × 2⁻¹) ÷ 2².",
        option_a: "1/2",
        option_b: "1",
        option_c: "2",
        option_d: "4",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "Simplify √50 − √8.",
        option_a: "2√2",
        option_b: "3√2",
        option_c: "4√2",
        option_d: "5√2",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "Rationalise the denominator of 5/√5.",
        option_a: "√5",
        option_b: "5√5",
        option_c: "1/√5",
        option_d: "√25",
        correct_option: "A",
        marks: 1
      },
      {
        question_text: "Find the determinant of the matrix [[3, 2], [4, 3]].",
        option_a: "1",
        option_b: "5",
        option_c: "9",
        option_d: "17",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "If the determinant of [[x, 2], [3, 4]] is 10, find x.",
        option_a: "2",
        option_b: "3",
        option_c: "4",
        option_d: "5",
        correct_option: "C",
        marks: 1
      },
      {
        question_text: "Solve x² − 9 = 0.",
        option_a: "x = 3 only",
        option_b: "x = −3 only",
        option_c: "x = ±3",
        option_d: "x = ±9",
        correct_option: "C",
        marks: 1
      },
      {
        question_text: "Evaluate log₂32.",
        option_a: "4",
        option_b: "5",
        option_c: "6",
        option_d: "8",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "Simplify (√7 + √3)(√7 − √3).",
        option_a: "4",
        option_b: "10",
        option_c: "√21",
        option_d: "2",
        correct_option: "A",
        marks: 1
      },
      {
        question_text: "Find the total surface area of a sphere of radius 7 cm. Take π = 22/7.",
        option_a: "308 cm²",
        option_b: "616 cm²",
        option_c: "154 cm²",
        option_d: "462 cm²",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "Latitude is measured as the angular distance of a place from the:",
        option_a: "Prime Meridian",
        option_b: "Equator",
        option_c: "North Pole",
        option_d: "International Date Line",
        correct_option: "B",
        marks: 1
      },
      {
        question_text: "A sphere has a radius of 6 cm. Calculate its volume in terms of π.",
        option_a: "288π cm³",
        option_b: "144π cm³",
        option_c: "216π cm³",
        option_d: "432π cm³",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "Find the inverse of the matrix [[2, 1], [3, 2]].",
        option_a: "[[2, -1], [-3, 2]]",
        option_b: "[[2, 1], [3, 2]]",
        option_c: "[[1, 2], [2, 3]]",
        option_d: "[[3, -1], [-2, 2]]",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "Solve simultaneously: 2x + y = 7 and x − y = 2. Hence find x² + y².",
        option_a: "10",
        option_b: "13",
        option_c: "17",
        option_d: "25",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "Two places lie on the same meridian at latitudes 30°N and 10°N. Calculate their approximate distance apart, taking 1° of latitude as 111 km.",
        option_a: "1,110 km",
        option_b: "2,220 km",
        option_c: "3,330 km",
        option_d: "4,440 km",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "A sum of ₦200,000 is invested at 10% compound interest per annum for 2 years. Calculate the amount.",
        option_a: "₦220,000",
        option_b: "₦240,000",
        option_c: "₦242,000",
        option_d: "₦244,000",
        correct_option: "C",
        marks: 3
      },
      {
        question_text: "Solve the equation √(x + 5) = 4.",
        option_a: "9",
        option_b: "11",
        option_c: "16",
        option_d: "21",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "The surface area of a sphere is 154 cm². Find its radius, taking π = 22/7.",
        option_a: "3.5 cm",
        option_b: "7 cm",
        option_c: "14 cm",
        option_d: "21 cm",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "Find the roots of the quadratic equation 2x² − 7x + 3 = 0.",
        option_a: "3 and 1/2",
        option_b: "−3 and −1/2",
        option_c: "2 and 3",
        option_d: "−2 and −3",
        correct_option: "A",
        marks: 3
      },
      {
        question_text: "A hemisphere has radius 3 cm. Find its curved surface area in terms of π.",
        option_a: "9π cm²",
        option_b: "18π cm²",
        option_c: "27π cm²",
        option_d: "36π cm²",
        correct_option: "B",
        marks: 3
      },
      {
        question_text: "A trader buys an article for ₦80,000 and sells it for ₦100,000. Calculate the percentage profit.",
        option_a: "20%",
        option_b: "25%",
        option_c: "30%",
        option_d: "40%",
        correct_option: "B",
        marks: 3
      }
    ],

    chemistry: [
      { question_text: "Which of the following is a physical change?", option_a: "Burning paper", option_b: "Rusting iron", option_c: "Melting ice", option_d: "Digesting food", correct_option: "C" },
      { question_text: "The smallest particle of an element that retains its chemical properties is called:", option_a: "Molecule", option_b: "Atom", option_c: "Ion", option_d: "Electron", correct_option: "B" },
      { question_text: "Which subatomic particle has no electrical charge?", option_a: "Electron", option_b: "Proton", option_c: "Neutron", option_d: "Positron", correct_option: "C" },
      { question_text: "The mass number of an atom is equal to the:", option_a: "Number of electrons only", option_b: "Number of protons only", option_c: "Sum of protons and neutrons", option_d: "Sum of electrons and protons", correct_option: "C" },
      { question_text: "Which of the following is an alkali metal?", option_a: "Calcium", option_b: "Magnesium", option_c: "Sodium", option_d: "Aluminium", correct_option: "C" },
      { question_text: "The valency of oxygen is:", option_a: "1", option_b: "2", option_c: "3", option_d: "4", correct_option: "B" },
      { question_text: "Which of the following is a compound?", option_a: "Iron", option_b: "Air", option_c: "Water", option_d: "Sulphur", correct_option: "C" },
      { question_text: "The chemical formula for calcium carbonate is:", option_a: "CaCO₃", option_b: "CaO", option_c: "Ca(OH)₂", option_d: "CaSO₄", correct_option: "A" },
      { question_text: "The relative atomic mass of carbon is:", option_a: "6", option_b: "8", option_c: "12", option_d: "14", correct_option: "C" },
      { question_text: "Avogadro's constant is approximately:", option_a: "6.02 × 10²³", option_b: "3.00 × 10⁸", option_c: "9.81", option_d: "1.60 × 10⁻¹⁹", correct_option: "A" },
      { question_text: "How many moles are present in 36 g of water (H₂O = 18)?", option_a: "1 mole", option_b: "2 moles", option_c: "3 moles", option_d: "4 moles", correct_option: "B" },
      { question_text: "What is the molar mass of carbon dioxide (CO₂)?", option_a: "28 g/mol", option_b: "32 g/mol", option_c: "40 g/mol", option_d: "44 g/mol", correct_option: "D" },
      { question_text: "Which gas turns limewater milky?", option_a: "Oxygen", option_b: "Nitrogen", option_c: "Carbon dioxide", option_d: "Hydrogen", correct_option: "C" },
      { question_text: "Which indicator turns red in acidic solutions?", option_a: "Blue litmus paper", option_b: "Red litmus paper", option_c: "Phenolphthalein", option_d: "Methyl orange in alkali", correct_option: "A" },
      { question_text: "A solution with pH 3 is:", option_a: "Neutral", option_b: "Acidic", option_c: "Alkaline", option_d: "Amphoteric", correct_option: "B" },
      { question_text: "The process of losing electrons is known as:", option_a: "Reduction", option_b: "Oxidation", option_c: "Neutralization", option_d: "Hydrolysis", correct_option: "B" },
      { question_text: "Which of the following is an example of an oxidation reaction?", option_a: "Rusting of iron", option_b: "Freezing water", option_c: "Melting wax", option_d: "Boiling ethanol", correct_option: "A" },
      { question_text: "The gas produced when zinc reacts with dilute hydrochloric acid is:", option_a: "Oxygen", option_b: "Carbon dioxide", option_c: "Hydrogen", option_d: "Chlorine", correct_option: "C" },
      { question_text: "The empirical formula of glucose (C₆H₁₂O₆) is:", option_a: "CH₂O", option_b: "C₂H₄O₂", option_c: "CHO", option_d: "C₃H₆O₃", correct_option: "A" },
      { question_text: "Which type of bond is formed by the transfer of electrons?", option_a: "Covalent bond", option_b: "Metallic bond", option_c: "Ionic bond", option_d: "Coordinate bond", correct_option: "C" },
      { question_text: "The oxidation number of oxygen in most compounds is:", option_a: "-2", option_b: "+2", option_c: "-1", option_d: "+1", correct_option: "A" },
      { question_text: "Which of the following is a strong acid?", option_a: "Ethanoic acid", option_b: "Carbonic acid", option_c: "Hydrochloric acid", option_d: "Citric acid", correct_option: "C" },
      { question_text: "The process by which a solid changes directly into a gas is called:", option_a: "Condensation", option_b: "Evaporation", option_c: "Sublimation", option_d: "Fusion", correct_option: "C" },
      { question_text: "Which of the following methods can be used to separate crude oil into fractions?", option_a: "Filtration", option_b: "Fractional distillation", option_c: "Chromatography", option_d: "Evaporation", correct_option: "B" },
      { question_text: "The main constituent of natural gas is:", option_a: "Ethane", option_b: "Methane", option_c: "Propane", option_d: "Butane", correct_option: "B" },
      { question_text: "The functional group present in alcohols is:", option_a: "-COOH", option_b: "-OH", option_c: "-CHO", option_d: "-NH₂", correct_option: "B" },
      { question_text: "Which hydrocarbon is an alkene?", option_a: "Methane", option_b: "Ethane", option_c: "Ethene", option_d: "Propane", correct_option: "C" },
      { question_text: "What is the IUPAC name of CH₄?", option_a: "Ethane", option_b: "Methane", option_c: "Propane", option_d: "Butane", correct_option: "B" },
      { question_text: "The catalyst commonly used in the Haber process is:", option_a: "Copper", option_b: "Iron", option_c: "Nickel", option_d: "Platinum", correct_option: "B" },
      { question_text: "Which of the following gases is responsible for acid rain?", option_a: "Hydrogen", option_b: "Nitrogen", option_c: "Sulphur dioxide", option_d: "Helium", correct_option: "C" }
    ],
    biology: [
      { question_text: "Which of the following is found in plant cells but absent in animal cells?", option_a: "Cell membrane", option_b: "Nucleus", option_c: "Cell wall", option_d: "Mitochondrion", correct_option: "C" },
      { question_text: "The movement of water molecules from a region of high concentration to low concentration through a selectively permeable membrane is called:", option_a: "Diffusion", option_b: "Osmosis", option_c: "Transpiration", option_d: "Active transport", correct_option: "B" },
      { question_text: "Which part of the plant absorbs water and mineral salts from the soil?", option_a: "Stem", option_b: "Leaves", option_c: "Root hairs", option_d: "Flowers", correct_option: "C" },
      { question_text: "The green pigment responsible for photosynthesis is called:", option_a: "Carotene", option_b: "Chlorophyll", option_c: "Melanin", option_d: "Xanthophyll", correct_option: "B" },
      { question_text: "Which process releases energy from food in living cells?", option_a: "Photosynthesis", option_b: "Respiration", option_c: "Digestion", option_d: "Excretion", correct_option: "B" },
      { question_text: "The functional unit of the kidney is the:", option_a: "Neuron", option_b: "Nephron", option_c: "Alveolus", option_d: "Glomerulus", correct_option: "B" },
      { question_text: "Which blood vessel carries oxygenated blood from the lungs to the heart?", option_a: "Pulmonary artery", option_b: "Aorta", option_c: "Pulmonary vein", option_d: "Vena cava", correct_option: "C" },
      { question_text: "The largest organ in the human body is the:", option_a: "Liver", option_b: "Brain", option_c: "Skin", option_d: "Heart", correct_option: "C" },
      { question_text: "Which chamber of the heart pumps oxygenated blood to the body?", option_a: "Right atrium", option_b: "Right ventricle", option_c: "Left atrium", option_d: "Left ventricle", correct_option: "D" },
      { question_text: "Which blood cells help to fight infections?", option_a: "Red blood cells", option_b: "Platelets", option_c: "White blood cells", option_d: "Plasma", correct_option: "C" },
      { question_text: "The exchange of gases in the lungs takes place in the:", option_a: "Bronchi", option_b: "Trachea", option_c: "Alveoli", option_d: "Larynx", correct_option: "C" },
      { question_text: "Which process removes metabolic waste from the body?", option_a: "Digestion", option_b: "Excretion", option_c: "Respiration", option_d: "Nutrition", correct_option: "B" },
      { question_text: "The loss of water vapour from plant leaves is known as:", option_a: "Respiration", option_b: "Germination", option_c: "Transpiration", option_d: "Photosynthesis", correct_option: "C" },
      { question_text: "Which tissue transports water from the roots to the leaves?", option_a: "Phloem", option_b: "Cambium", option_c: "Xylem", option_d: "Epidermis", correct_option: "C" },
      { question_text: "Food manufactured in leaves is transported through the:", option_a: "Xylem", option_b: "Phloem", option_c: "Cortex", option_d: "Root hairs", correct_option: "B" },
      { question_text: "Which of the following is NOT a characteristic of living things?", option_a: "Respiration", option_b: "Growth", option_c: "Photosynthesis", option_d: "Movement", correct_option: "C" },
      { question_text: "The scientific study of heredity is called:", option_a: "Ecology", option_b: "Physiology", option_c: "Genetics", option_d: "Taxonomy", correct_option: "C" },
      { question_text: "A dominant gene is represented by:", option_a: "A capital letter", option_b: "A small letter", option_c: "A number", option_d: "A symbol", correct_option: "A" },
      { question_text: "The sex chromosomes in a human female are:", option_a: "XY", option_b: "XX", option_c: "YY", option_d: "XO", correct_option: "B" },
      { question_text: "Variation among organisms is mainly caused by:", option_a: "Respiration", option_b: "Reproduction", option_c: "Genetic inheritance and environment", option_d: "Excretion", correct_option: "C" },
      { question_text: "Which kingdom does Amoeba belong to?", option_a: "Animalia", option_b: "Plantae", option_c: "Protista", option_d: "Fungi", correct_option: "C" },
      { question_text: "The scientific name of humans is:", option_a: "Homo erectus", option_b: "Homo sapiens", option_c: "Pan troglodytes", option_d: "Australopithecus", correct_option: "B" },
      { question_text: "Which level of classification comes immediately after kingdom?", option_a: "Family", option_b: "Order", option_c: "Phylum", option_d: "Class", correct_option: "C" },
      { question_text: "The relationship in which both organisms benefit is called:", option_a: "Parasitism", option_b: "Commensalism", option_c: "Mutualism", option_d: "Predation", correct_option: "C" },
      { question_text: "Green plants are referred to as:", option_a: "Consumers", option_b: "Decomposers", option_c: "Producers", option_d: "Scavengers", correct_option: "C" },
      { question_text: "Which of the following diseases is caused by a virus?", option_a: "Tuberculosis", option_b: "Malaria", option_c: "Measles", option_d: "Typhoid", correct_option: "C" },
      { question_text: "The vector that transmits malaria is the:", option_a: "Housefly", option_b: "Tsetse fly", option_c: "Female Anopheles mosquito", option_d: "Cockroach", correct_option: "C" },
      { question_text: "Which vitamin is produced in the skin in the presence of sunlight?", option_a: "Vitamin A", option_b: "Vitamin B", option_c: "Vitamin C", option_d: "Vitamin D", correct_option: "D" },
      { question_text: "The deficiency disease caused by lack of vitamin C is:", option_a: "Rickets", option_b: "Scurvy", option_c: "Beriberi", option_d: "Night blindness", correct_option: "B" },
      { question_text: "Which nutrient is mainly responsible for body building and tissue repair?", option_a: "Carbohydrates", option_b: "Fats", option_c: "Proteins", option_d: "Vitamins", correct_option: "C" }
    ]
  }
};