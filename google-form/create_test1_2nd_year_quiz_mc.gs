// create_test1_2nd_year_quiz_mc.gs
// TEST 1 - Diagnostic Unit (2nd year) - Google Form Quiz (all multiple choice)
// Short version: 15 points max. Same topics; different numbers; English level B.
// Number sets: Natural (N) and Whole (W), as in class.
// Correct answers are shuffled across A/B/C/D (not always option A).
// Question titles are NOT numbered (reorder freely in Forms).
// Paste into Codigo.gs -> Run createTest1SecondYearQuizMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc

function createTest1SecondYearQuizMC() {
  var form = FormApp.create('TEST 1 - Diagnostic Unit (2nd year)');
  form.setDescription(
    'Diagnostic review quiz for Math II (15 points).\n' +
    'Topics: natural and whole numbers, properties, friendly grouping, ' +
    'common factors, primes, LCM and GCF.\n' +
    'All questions are multiple choice.'
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thanks! Check your score if the teacher enabled it.');

  form.addTextItem().setTitle('Full name').setRequired(true);
  var course = form.addListItem();
  course.setTitle('Course');
  course.setChoiceValues(['2nd A', '2nd B']);
  course.setRequired(true);

  // A) Sets — 3 pts
  form.addSectionHeaderItem().setTitle('A) Natural numbers (N) and whole numbers (W) — 3 pts');
  addMc_(form, 'The set of whole numbers (W) starts from the number 1.', ['False', 'True'], 'False', 1);
  addMc_(form, 'All natural numbers are whole numbers.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The smallest natural number is 1.', ['True', 'False'], 'True', 1);

  // B) Properties — 3 pts
  form.addSectionHeaderItem().setTitle('B) Properties of operations — 3 pts');
  addMc_(form, 'Division is commutative.', ['False', 'True'], 'False', 1);
  addMc_(form, 'Which property is shown by 6 × 4 = 4 × 6?', ['Commutative Property', 'Associative Property', 'Closure Property', 'Additive Identity'], 'Commutative Property', 1);
  addMc_(form, 'Which property is shown by 3(5 + 2) = 3 × 5 + 3 × 2?', ['Distributive Property', 'Associative Property', 'Commutative Property', 'Closure Property'], 'Distributive Property', 1);

  // C) Friendly regroup — 2 pts
  form.addSectionHeaderItem().setTitle('C) Friendly sums and products — 2 pts');
  addMc_(form, '126 + 74 + 56 = ?', ['256', '246', '266', '236'], '256', 1);
  addMc_(form, '5 × 16 × 20 = ?', ['1,600', '1,200', '800', '2,000'], '1,600', 1);

  // D) Break apart — 1 pt
  form.addSectionHeaderItem().setTitle('D) Break a number apart — 1 pt');
  addMc_(form, '7 × 103. Break 103 as a sum. Which is correct?', ['7 × (100 + 3) = 700 + 21 = 721', '7 × (100 + 3) = 700 + 3 = 703', '7 × (90 + 13) = 630 + 13 = 643', '7 × (100 − 3) = 700 − 3 = 697'], '7 × (100 + 3) = 700 + 21 = 721', 1);

  // E) Common factor — 1 pt
  form.addSectionHeaderItem().setTitle('E) Pull out the common factor — 1 pt');
  addMc_(form, '36 × 8 + 36 × 2. Pull out the common factor. Result?', ['36 × (8 + 2) = 360', '36 × (8 + 2) = 288', '8 × (36 + 2) = 304', '36 + 8 + 2 = 46'], '36 × (8 + 2) = 360', 1);

  // F) Property in a step — 1 pt
  form.addSectionHeaderItem().setTitle('F) Which property? — 1 pt');
  addMc_(form, 'Start: (24 × 15) × 5. Step: (15 × 24) × 5. Which property?', ['Commutative Property', 'Associative Property', 'Distributive Property', 'Closure Property'], 'Commutative Property', 1);

  // G) Primes — 2 pts
  form.addSectionHeaderItem().setTitle('G) Prime numbers — 2 pts');
  addMc_(form, 'A prime number is a natural number greater than 1 that has exactly...', ['two factors: 1 and itself', 'one factor: itself', 'three factors', 'infinitely many factors'], 'two factors: 1 and itself', 1);
  addMc_(form, 'Is 49 prime or composite?', ['COMPOSITE', 'PRIME'], 'COMPOSITE', 1);

  // H) LCM — 1 pt
  form.addSectionHeaderItem().setTitle('H) LCM — 1 pt');
  addMc_(form, 'LCM of 48 and 72 (prime factorization) is...', ['144', '24', '96', '216'], '144', 1);

  // I) GCF — 1 pt
  form.addSectionHeaderItem().setTitle('I) GCF — 1 pt');
  addMc_(form, 'GCF of 42, 70 and 98 (prime factorization) is...', ['14', '7', '21', '28'], '14', 1);

  // Total = 15 points
  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('TOTAL_POINTS: 15');
}

function addMc_(form, title, options, correct, points) {
  var item = form.addMultipleChoiceItem();
  item.setTitle(title);
  item.setRequired(true);
  item.setPoints(points || 1);
  var shuffled = options.slice();
  for (var i = shuffled.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = tmp;
  }
  item.setChoices(shuffled.map(function (opt) {
    return item.createChoice(opt, opt === correct);
  }));
}
