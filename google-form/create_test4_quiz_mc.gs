// TEST 4 - Exponents and PEMDAS - all multiple choice
// Numbers and contexts are VARIATIONS of the paper test (not identical).
// English level B / 1st year.
// 1. script.google.com -> New project
// 2. Delete Codigo.gs and paste THIS whole file
// 3. Run createTest4QuizMC -> Authorize
// 4. Copy EDIT / RESPOND from the log
// Tip: paste from .gs / GitHub raw, NOT from a Google Doc
// Notation: sqrt = square root, cbrt = cube root, ^ = exponent

function createTest4QuizMC() {
  var form = FormApp.create('TEST 4 - Exponents and PEMDAS (1st year)');
  form.setDescription(
    'Review quiz: properties of exponents and PEMDAS order of operations.\n' +
    'Includes square roots (sqrt) and cube roots (cbrt).\n' +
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
    "title": "Simplify using exponent properties: 3^2 x 3^4 = ?",
    "options": [
      "3^6",
      "3^8",
      "9^6",
      "3^2"
    ],
    "correct": "3^6",
    "points": 1
  },
  {
    "title": "Simplify: 5^7 / 5^3 = ?",
    "options": [
      "5^4",
      "5^10",
      "5^21",
      "25^4"
    ],
    "correct": "5^4",
    "points": 1
  },
  {
    "title": "Simplify: (2^3)^4 = ?",
    "options": [
      "2^12",
      "2^7",
      "8^4",
      "2^81"
    ],
    "correct": "2^12",
    "points": 1
  },
  {
    "title": "What is the value of 2^0?",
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
    "title": "Simplify: 7^1 = ?",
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
    "title": "A gamer unlocks 2^3 new levels today and 2^5 more tomorrow. Total levels as a power of 2?",
    "options": [
      "2^8",
      "2^15",
      "4^8",
      "2^35"
    ],
    "correct": "2^8",
    "points": 2
  },
  {
    "title": "A stream has 10^6 viewers in the morning and later only 1/10^2 of them stay. How many stay, as a power of 10?",
    "options": [
      "10^4",
      "10^8",
      "10^3",
      "10^12"
    ],
    "correct": "10^4",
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
    "title": "Calculate: 3 + 4 x 2 = ?",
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
    "title": "Calculate: (3 + 4) x 2 = ?",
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
    "title": "What is sqrt(81)?",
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
    "title": "What is the cube root of 27 (cbrt(27))?",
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
    "title": "What is 2^5?",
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
    "title": "PEMDAS: (sqrt(49) + cbrt(8)) x 3^2 = ?",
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
    "title": "PEMDAS: sqrt(13^2 - 5^2) + (cbrt(27) - 1)^2 = ?",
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
    "title": "PEMDAS: (cbrt(64) - sqrt(9))^3 + sqrt(36) = ?",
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
    "title": "PEMDAS: (sqrt(5^2 + 12^2) - cbrt(8)) x 2^3 = ?",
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
    "title": "PEMDAS: (sqrt(100) - cbrt(27))^2 x sqrt(9) - 2^2 = ?",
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
    "title": "PEMDAS: (sqrt(36) + 2^3) x cbrt(27) = ?",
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
    "title": "PEMDAS: sqrt(15^2 - 9^2) + (cbrt(8) + 1)^2 = ?",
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
    "title": "PEMDAS: (cbrt(125) - sqrt(4))^2 + sqrt(49) = ?",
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
    "title": "A racing game score: (sqrt(8^2 + 6^2) + cbrt(64)) x 3 = ?",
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
    "title": "PEMDAS: (sqrt(81) - cbrt(8))^2 x sqrt(16) - 2^3 = ?",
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
    "title": "True or False: 2^3 x 2^3 = 2^9",
    "options": [
      "False",
      "True"
    ],
    "correct": "False",
    "points": 1
  },
  {
    "title": "True or False: (3^2)^3 = 3^6",
    "options": [
      "True",
      "False"
    ],
    "correct": "True",
    "points": 1
  },
  {
    "title": "Which expression equals 2^3 x 5^3?",
    "options": [
      "(2 x 5)^3",
      "2^3 x 5",
      "10^6",
      "2 x 5^3"
    ],
    "correct": "(2 x 5)^3",
    "points": 1
  }
];
