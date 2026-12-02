// TEST 4 - Exponents and PEMDAS - all multiple choice
// Uses math symbols: √ ∛ ² ³ ⁴ ...
// 1. script.google.com -> New project
// 2. Delete Codigo.gs and paste THIS whole file
// 3. Run createTest4QuizMC -> Authorize
// 4. Copy EDIT / RESPOND from the log
// Tip: paste from this .gs file / GitHub raw (UTF-8), NOT from a Google Doc

function createTest4QuizMC() {
  var form = FormApp.create('TEST 4 - Exponents and PEMDAS (1st year)');
  form.setDescription(
    'Review quiz: properties of exponents and PEMDAS order of operations.\n' +
    'Uses symbols: √ square root, ∛ cube root, and superscripts for powers (e.g. 2³).\n' +
    'All questions are multiple choice. Numbers/contexts vary from the paper test.'
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage('Thanks! Check your score if the teacher enabled it.');

  form.addTextItem().setTitle('Full name').setRequired(true);
  var course = form.addListItem();
  course.setTitle('Course');
  course.setChoiceValues(['1st A', '1st B']);
  course.setRequired(true);

  QUESTIONS_.forEach(function (q, index) {
    var item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + q.title);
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
      "3⁶",
      "3⁸",
      "9⁶",
      "3²"
    ],
    "correct": "3⁶",
    "points": 1
  },
  {
    "title": "Simplify: 5⁷ ÷ 5³ = ?",
    "options": [
      "5⁴",
      "5¹⁰",
      "5²¹",
      "25⁴"
    ],
    "correct": "5⁴",
    "points": 1
  },
  {
    "title": "Simplify: (2³)⁴ = ?",
    "options": [
      "2¹²",
      "2⁷",
      "8⁴",
      "2⁸¹"
    ],
    "correct": "2¹²",
    "points": 1
  },
  {
    "title": "What is the value of 2⁰?",
    "options": [
      "1",
      "0",
      "2",
      "undefined"
    ],
    "correct": "1",
    "points": 1
  },
  {
    "title": "Simplify: 7¹ = ?",
    "options": [
      "7",
      "1",
      "0",
      "71"
    ],
    "correct": "7",
    "points": 1
  },
  {
    "title": "A gamer unlocks 2³ new levels today and 2⁵ more tomorrow. Total levels as a power of 2?",
    "options": [
      "2⁸",
      "2¹⁵",
      "4⁸",
      "2³⁵"
    ],
    "correct": "2⁸",
    "points": 2
  },
  {
    "title": "A stream has 10⁶ viewers in the morning and later only 1/10² of them stay. How many stay, as a power of 10?",
    "options": [
      "10⁴",
      "10⁸",
      "10³",
      "10¹²"
    ],
    "correct": "10⁴",
    "points": 2
  },
  {
    "title": "In PEMDAS, which operation do you do first?",
    "options": [
      "Parentheses",
      "Multiplication",
      "Addition",
      "Exponents"
    ],
    "correct": "Parentheses",
    "points": 1
  },
  {
    "title": "What is the correct order after Parentheses in PEMDAS?",
    "options": [
      "Exponents, then Multiply/Divide, then Add/Subtract",
      "Add, then Multiply, then Exponents",
      "Multiply, then Exponents, then Add",
      "Divide only, then Add"
    ],
    "correct": "Exponents, then Multiply/Divide, then Add/Subtract",
    "points": 1
  },
  {
    "title": "Calculate: 3 + 4 × 2 = ?",
    "options": [
      "11",
      "14",
      "10",
      "24"
    ],
    "correct": "11",
    "points": 1
  },
  {
    "title": "Calculate: (3 + 4) × 2 = ?",
    "options": [
      "14",
      "11",
      "10",
      "24"
    ],
    "correct": "14",
    "points": 1
  },
  {
    "title": "What is √81?",
    "options": [
      "9",
      "8",
      "18",
      "40.5"
    ],
    "correct": "9",
    "points": 1
  },
  {
    "title": "What is ∛27?",
    "options": [
      "3",
      "9",
      "6",
      "81"
    ],
    "correct": "3",
    "points": 1
  },
  {
    "title": "What is 2⁵?",
    "options": [
      "32",
      "10",
      "25",
      "64"
    ],
    "correct": "32",
    "points": 1
  },
  {
    "title": "PEMDAS: (√49 + ∛8) × 3² = ?",
    "options": [
      "81",
      "27",
      "54",
      "99"
    ],
    "correct": "81",
    "points": 2
  },
  {
    "title": "PEMDAS: √(13² − 5²) + (∛27 − 1)² = ?",
    "options": [
      "16",
      "12",
      "20",
      "9"
    ],
    "correct": "16",
    "points": 2
  },
  {
    "title": "PEMDAS: (∛64 − √9)³ + √36 = ?",
    "options": [
      "7",
      "6",
      "10",
      "1"
    ],
    "correct": "7",
    "points": 2
  },
  {
    "title": "PEMDAS: (√(5² + 12²) − ∛8) × 2³ = ?",
    "options": [
      "88",
      "80",
      "104",
      "64"
    ],
    "correct": "88",
    "points": 2
  },
  {
    "title": "PEMDAS: (√100 − ∛27)² × √9 − 2² = ?",
    "options": [
      "143",
      "147",
      "139",
      "100"
    ],
    "correct": "143",
    "points": 2
  },
  {
    "title": "PEMDAS: (√36 + 2³) × ∛27 = ?",
    "options": [
      "42",
      "30",
      "48",
      "24"
    ],
    "correct": "42",
    "points": 2
  },
  {
    "title": "PEMDAS: √(15² − 9²) + (∛8 + 1)² = ?",
    "options": [
      "21",
      "12",
      "18",
      "15"
    ],
    "correct": "21",
    "points": 2
  },
  {
    "title": "PEMDAS: (∛125 − √4)² + √49 = ?",
    "options": [
      "16",
      "9",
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
      "36",
      "30",
      "48"
    ],
    "correct": "42",
    "points": 2
  },
  {
    "title": "PEMDAS: (√81 − ∛8)² × √16 − 2³ = ?",
    "options": [
      "188",
      "196",
      "180",
      "160"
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
      "2³ × 5",
      "10⁶",
      "2 × 5³"
    ],
    "correct": "(2 × 5)³",
    "points": 1
  }
];
