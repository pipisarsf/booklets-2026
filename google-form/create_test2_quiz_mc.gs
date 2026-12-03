// create_test2_quiz_mc.gs
// Correct answers are shuffled across A/B/C/D (not always option A).
// Question titles are NOT numbered (reorder freely in Forms).\n// Paste into Codigo.gs -> Run createTest2QuizMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc

function createTest2QuizMC() {
  var form = FormApp.create("TEST 2 - Prime Numbers, Factors, GCF and LCM");
  form.setDescription("Review quiz based on Test 2.\\nTopics: prime and composite, multiples and factors, divisibility, prime factorization, GCF, LCM.\\nAll questions are multiple choice. Powers use symbols (e.g. 2³ × 5).");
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
    "title": "Is 19 prime or composite?",
    "options": [
      "COMPOSITE",
      "PRIME"
    ],
    "correct": "PRIME",
    "points": 1
  },
  {
    "title": "Is 28 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": "COMPOSITE",
    "points": 1
  },
  {
    "title": "Is 31 prime or composite?",
    "options": [
      "COMPOSITE",
      "PRIME"
    ],
    "correct": "PRIME",
    "points": 1
  },
  {
    "title": "Is 51 prime or composite?",
    "options": [
      "COMPOSITE",
      "PRIME"
    ],
    "correct": "COMPOSITE",
    "points": 1
  },
  {
    "title": "Is 97 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": "PRIME",
    "points": 1
  },
  {
    "title": "Complete: 54 is ________ of 6 and 9.",
    "options": [
      "a multiple",
      "a factor",
      "divisible"
    ],
    "correct": "a multiple",
    "points": 1
  },
  {
    "title": "Complete: 8 is ________ of 64.",
    "options": [
      "a multiple",
      "a factor",
      "divisible"
    ],
    "correct": "a factor",
    "points": 1
  },
  {
    "title": "Complete: 63 is ________ by 7.",
    "options": [
      "a factor",
      "divisible",
      "a multiple"
    ],
    "correct": "divisible",
    "points": 1
  },
  {
    "title": "A prime number is a natural number greater than 1 that has...",
    "options": [
      "Only even factors",
      "More than two factors",
      "No factors",
      "Exactly two factors: 1 and itself"
    ],
    "correct": "Exactly two factors: 1 and itself",
    "points": 1
  },
  {
    "title": "Is 7,128 divisible by 2?",
    "options": [
      "NO",
      "YES"
    ],
    "correct": "YES",
    "points": 1
  },
  {
    "title": "Is 7,128 divisible by 5?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": "NO",
    "points": 1
  },
  {
    "title": "Is 8,415 divisible by 3?",
    "options": [
      "NO",
      "YES"
    ],
    "correct": "YES",
    "points": 1
  },
  {
    "title": "Is 8,415 divisible by 2?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": "NO",
    "points": 1
  },
  {
    "title": "Is 8,415 divisible by 5?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": "YES",
    "points": 1
  },
  {
    "title": "Which list shows ALL factors of 20?",
    "options": [
      "1, 2, 4, 5, 10, 20",
      "1, 2, 4, 10, 20",
      "1, 4, 5, 20",
      "2, 4, 5, 10"
    ],
    "correct": "1, 2, 4, 5, 10, 20",
    "points": 1
  },
  {
    "title": "Which list shows ALL factors of 36?",
    "options": [
      "1, 2, 3, 4, 6, 9, 12, 18, 36",
      "2, 3, 4, 6, 9, 12, 18",
      "1, 2, 3, 6, 9, 12, 18, 36",
      "1, 3, 4, 6, 9, 12, 18, 36"
    ],
    "correct": "1, 2, 3, 4, 6, 9, 12, 18, 36",
    "points": 1
  },
  {
    "title": "Which list shows the first FIVE multiples of 7?",
    "options": [
      "1, 7, 14, 21, 28",
      "0, 7, 14, 21, 28",
      "7, 14, 21, 28, 42",
      "7, 14, 21, 28, 35"
    ],
    "correct": "7, 14, 21, 28, 35",
    "points": 1
  },
  {
    "title": "Which list shows the first FIVE multiples of 8?",
    "options": [
      "2, 4, 6, 8, 10",
      "0, 8, 16, 24, 32",
      "8, 16, 24, 32, 48",
      "8, 16, 24, 32, 40"
    ],
    "correct": "8, 16, 24, 32, 40",
    "points": 1
  },
  {
    "title": "Prime factorization of 40. Choose the correct final result.",
    "options": [
      "4 × 2 × 5",
      "2³ × 5",
      "2² × 10",
      "2 × 20"
    ],
    "correct": "2³ × 5",
    "points": 2
  },
  {
    "title": "Prime factorization of 54. Choose the correct final result.",
    "options": [
      "2 × 27",
      "2² × 3²",
      "2 × 3³",
      "3² × 6"
    ],
    "correct": "2 × 3³",
    "points": 2
  },
  {
    "title": "What is the GCF of 20 and 30?",
    "options": [
      "10",
      "60",
      "5",
      "20"
    ],
    "correct": "10",
    "points": 2
  },
  {
    "title": "What is the GCF of 18 and 24?",
    "options": [
      "72",
      "12",
      "3",
      "6"
    ],
    "correct": "6",
    "points": 2
  },
  {
    "title": "What is the LCM of 18 and 24?",
    "options": [
      "48",
      "36",
      "6",
      "72"
    ],
    "correct": "72",
    "points": 2
  },
  {
    "title": "What is the LCM of 16 and 32?",
    "options": [
      "32",
      "16",
      "48",
      "8"
    ],
    "correct": "32",
    "points": 2
  },
  {
    "title": "Two trains leave every 15 and 20 minutes. They leave together at 9:00 a.m. After how many minutes will they leave together again?",
    "options": [
      "60",
      "35",
      "300",
      "20"
    ],
    "correct": "60",
    "points": 2
  },
  {
    "title": "Maria has 24 stickers and Tom has 36. Greatest identical group size with none left over?",
    "options": [
      "6",
      "60",
      "24",
      "12"
    ],
    "correct": "12",
    "points": 2
  }
];
