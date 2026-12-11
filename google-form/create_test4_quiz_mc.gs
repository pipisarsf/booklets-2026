// create_test4_quiz_mc.gs
// Correct answers are shuffled across A/B/C/D (not always option A).
// Question titles are NOT numbered (reorder freely in Forms).\n// Paste into Codigo.gs -> Run createTest4QuizMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc

function createTest4QuizMC() {
  var form = FormApp.create("TEST 4 - Exponents and PEMDAS (1st year)");
  form.setDescription("Review quiz: properties of exponents and PEMDAS.\\nUses symbols: √ square root, ∛ cube root, and superscripts for powers (e.g. 2³).\\nAll questions are multiple choice. Numbers/contexts vary from the paper test.");
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thanks! Check your score if the teacher enabled it.');

  form.addTextItem().setTitle('Full name').setRequired(true);
  var course = form.addListItem();
  course.setTitle('Course');
  course.setChoiceValues(['1st A', '1st B']);
  course.setRequired(true);

  QUESTIONS_.forEach(function (q) {
    var item = form.addMultipleChoiceItem();
    item.setTitle(q.title);
    item.setRequired(true);
    item.setPoints(q.points || 1);
    item.setChoices(q.options.map(function (opt) {
      return item.createChoice(opt, opt === q.correct);
    }));
  });

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('Questions: ' + QUESTIONS_.length);
}

var QUESTIONS_ = [
  {
    "title": "Simplify using exponent properties: 3² × 3⁴ = ?",
    "options": [
      "3²",
      "9⁶",
      "3⁸",
      "3⁶"
    ],
    "correct": "3⁶",
    "points": 1
  },
  {
    "title": "Simplify: 5⁷ ÷ 5³ = ?",
    "options": [
      "5²¹",
      "5⁴",
      "5¹⁰",
      "25⁴"
    ],
    "correct": "5⁴",
    "points": 1
  },
  {
    "title": "Simplify: (2³)⁴ = ?",
    "options": [
      "8⁴",
      "2⁸¹",
      "2⁷",
      "2¹²"
    ],
    "correct": "2¹²",
    "points": 1
  },
  {
    "title": "What is the value of 2⁰?",
    "options": [
      "2",
      "1",
      "undefined",
      "0"
    ],
    "correct": "1",
    "points": 1
  },
  {
    "title": "Simplify: 7¹ = ?",
    "options": [
      "1",
      "71",
      "7",
      "0"
    ],
    "correct": "7",
    "points": 1
  },
  {
    "title": "A gamer unlocks 2³ new levels today and 2⁵ more tomorrow. Total levels as a power of 2?",
    "options": [
      "4⁸",
      "2⁸",
      "2¹⁵",
      "2³⁵"
    ],
    "correct": "2⁸",
    "points": 2
  },
  {
    "title": "A stream has 10⁶ viewers in the morning and later only 1/10² of them stay. How many stay, as a power of 10?",
    "options": [
      "10¹²",
      "10⁸",
      "10³",
      "10⁴"
    ],
    "correct": "10⁴",
    "points": 2
  },
  {
    "title": "In PEMDAS, which operation do you do first?",
    "options": [
      "Exponents",
      "Multiplication",
      "Addition",
      "Parentheses"
    ],
    "correct": "Parentheses",
    "points": 1
  },
  {
    "title": "What is the correct order after Parentheses in PEMDAS?",
    "options": [
      "Divide only, then Add",
      "Add, then Multiply, then Exponents",
      "Multiply, then Exponents, then Add",
      "Exponents, then Multiply/Divide, then Add/Subtract"
    ],
    "correct": "Exponents, then Multiply/Divide, then Add/Subtract",
    "points": 1
  },
  {
    "title": "Calculate: 3 + 4 × 2 = ?",
    "options": [
      "14",
      "10",
      "11",
      "24"
    ],
    "correct": "11",
    "points": 1
  },
  {
    "title": "Calculate: (3 + 4) × 2 = ?",
    "options": [
      "24",
      "14",
      "11",
      "10"
    ],
    "correct": "14",
    "points": 1
  },
  {
    "title": "What is √81?",
    "options": [
      "18",
      "40.5",
      "8",
      "9"
    ],
    "correct": "9",
    "points": 1
  },
  {
    "title": "What is ∛27?",
    "options": [
      "3",
      "81",
      "9",
      "6"
    ],
    "correct": "3",
    "points": 1
  },
  {
    "title": "What is 2⁵?",
    "options": [
      "10",
      "64",
      "32",
      "25"
    ],
    "correct": "32",
    "points": 1
  },
  {
    "title": "PEMDAS: (√49 + ∛8) × 3² = ?",
    "options": [
      "54",
      "99",
      "81",
      "27"
    ],
    "correct": "81",
    "points": 2
  },
  {
    "title": "PEMDAS: √(13² − 5²) + (∛27 − 1)² = ?",
    "options": [
      "9",
      "20",
      "16",
      "12"
    ],
    "correct": "16",
    "points": 2
  },
  {
    "title": "PEMDAS: (∛64 − √9)³ + √36 = ?",
    "options": [
      "1",
      "6",
      "10",
      "7"
    ],
    "correct": "7",
    "points": 2
  },
  {
    "title": "PEMDAS: (√(5² + 12²) − ∛8) × 2³ = ?",
    "options": [
      "64",
      "104",
      "80",
      "88"
    ],
    "correct": "88",
    "points": 2
  },
  {
    "title": "PEMDAS: (√100 − ∛27)² × √9 − 2² = ?",
    "options": [
      "143",
      "100",
      "147",
      "139"
    ],
    "correct": "143",
    "points": 2
  },
  {
    "title": "PEMDAS: (√36 + 2³) × ∛27 = ?",
    "options": [
      "24",
      "42",
      "48",
      "30"
    ],
    "correct": "42",
    "points": 2
  },
  {
    "title": "PEMDAS: √(15² − 9²) + (∛8 + 1)² = ?",
    "options": [
      "15",
      "21",
      "18",
      "12"
    ],
    "correct": "21",
    "points": 2
  },
  {
    "title": "PEMDAS: (∛125 − √4)² + √49 = ?",
    "options": [
      "9",
      "16",
      "25",
      "7"
    ],
    "correct": "16",
    "points": 2
  },
  {
    "title": "A racing game score: (√(8² + 6²) + ∛64) × 3 = ?",
    "options": [
      "42",
      "48",
      "36",
      "30"
    ],
    "correct": "42",
    "points": 2
  },
  {
    "title": "PEMDAS: (√81 − ∛8)² × √16 − 2³ = ?",
    "options": [
      "180",
      "196",
      "160",
      "188"
    ],
    "correct": "188",
    "points": 2
  },
  {
    "title": "True or False: 2³ × 2³ = 2⁹",
    "options": [
      "False",
      "True"
    ],
    "correct": "False",
    "points": 1
  },
  {
    "title": "True or False: (3²)³ = 3⁶",
    "options": [
      "True",
      "False"
    ],
    "correct": "True",
    "points": 1
  },
  {
    "title": "Which expression equals 2³ × 5³?",
    "options": [
      "(2 × 5)³",
      "10⁶",
      "2³ × 5",
      "2 × 5³"
    ],
    "correct": "(2 × 5)³",
    "points": 1
  }
];
