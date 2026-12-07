// create_test1_2nd_year_quiz_mc.gs
// TEST 1 - Diagnostic Unit (2nd year) - Google Form Quiz (all multiple choice)
// Same topics as the paper tests; different numbers; English level B.
// Number sets: Natural (N) and Whole (W), as in class.
// Correct answers are shuffled across A/B/C/D (not always option A).
// Question titles are NOT numbered (reorder freely in Forms).
// Paste into Codigo.gs -> Run createTest1SecondYearQuizMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Note: Google Forms uses its own font; Arial 12 is for printed paper versions.

function createTest1SecondYearQuizMC() {
  var form = FormApp.create('TEST 1 - Diagnostic Unit (2nd year)');
  form.setDescription(
    'Diagnostic review quiz for Math II.\n' +
    'Topics: natural and whole numbers, properties (closure, commutative, associative, distributive, identities), ' +
    'friendly grouping, common factors, primes, LCM and GCF.\n' +
    'All questions are multiple choice. Use × and − symbols in the options.'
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

  form.addSectionHeaderItem().setTitle('A) Natural numbers (N) and whole numbers (W)');
  addMc_(form, 'The set of whole numbers (W) starts from the number 1.', ['False', 'True'], 'False', 1);
  addMc_(form, 'All natural numbers are whole numbers.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The smallest natural number is 1.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The set of natural numbers includes negative numbers.', ['False', 'True'], 'False', 1);
  addMc_(form, 'Whole numbers do not include negative numbers.', ['True', 'False'], 'True', 1);
  addMc_(form, 'Zero (0) belongs to the whole numbers (W).', ['True', 'False'], 'True', 1);

  form.addSectionHeaderItem().setTitle('B) Properties of operations');
  addMc_(form, 'Subtraction of whole numbers always follows the Closure Property.', ['False', 'True'], 'False', 1);
  addMc_(form, 'Addition of whole numbers satisfies the Closure Property.', ['True', 'False'], 'True', 1);
  addMc_(form, 'Zero (0) is the additive identity because a + 0 = a.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The number 1 is the multiplicative identity.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The number 0 is the multiplicative identity.', ['False', 'True'], 'False', 1);
  addMc_(form, 'The Commutative Property applies to both addition and multiplication.', ['True', 'False'], 'True', 1);
  addMc_(form, 'Division is commutative.', ['False', 'True'], 'False', 1);
  addMc_(form, 'The Associative Property means the way numbers are grouped does not change the result in addition or multiplication.', ['True', 'False'], 'True', 1);
  addMc_(form, 'The Distributive Property only works for addition, not for subtraction.', ['False', 'True'], 'False', 1);
  addMc_(form, 'Which property is shown by 6 × 4 = 4 × 6?', ['Commutative Property', 'Associative Property', 'Closure Property', 'Additive Identity'], 'Commutative Property', 1);
  addMc_(form, 'Which property is shown by (3 + 5) + 2 = 3 + (5 + 2)?', ['Associative Property', 'Commutative Property', 'Distributive Property', 'Multiplicative Identity'], 'Associative Property', 1);
  addMc_(form, 'Which property is shown by 3(5 + 2) = 3 × 5 + 3 × 2?', ['Distributive Property', 'Associative Property', 'Commutative Property', 'Closure Property'], 'Distributive Property', 1);
  addMc_(form, 'Which property is shown by 9 + 0 = 9?', ['Additive Identity', 'Multiplicative Identity', 'Commutative Property', 'Associative Property'], 'Additive Identity', 1);
  addMc_(form, '7 + 8 = 15 (the result is still a whole number). Which property?', ['Closure Property', 'Associative Property', 'Distributive Property', 'Additive Identity'], 'Closure Property', 1);

  form.addSectionHeaderItem().setTitle('C) Friendly sums and products (regroup)');
  addMc_(form, '126 + 74 + 56. Best friendly grouping first?', ['(126 + 74) + 56', '(126 + 56) + 74', '126 + (56 + 74)', '(74 + 56) + 126'], '(126 + 74) + 56', 1);
  addMc_(form, '126 + 74 + 56 = ?', ['256', '246', '266', '236'], '256', 1);
  addMc_(form, '5 × 16 × 20. Best friendly grouping first?', ['(5 × 20) × 16', '(5 × 16) × 20', '5 × (16 × 20)', '(16 × 20) × 5'], '(5 × 20) × 16', 1);
  addMc_(form, '5 × 16 × 20 = ?', ['1,600', '1,200', '800', '2,000'], '1,600', 1);
  addMc_(form, 'Which properties help you regroup 126 + 74 + 56 into a friendly sum?', ['Commutative and Associative', 'Distributive only', 'Closure only', 'Additive Identity only'], 'Commutative and Associative', 1);

  form.addSectionHeaderItem().setTitle('D) Break a number apart (distributive)');
  addMc_(form, '7 × 103. Break 103 as a sum. Which is correct?', ['7 × (100 + 3) = 700 + 21 = 721', '7 × (100 + 3) = 700 + 3 = 703', '7 × (90 + 13) = 630 + 13 = 643', '7 × (100 − 3) = 700 − 3 = 697'], '7 × (100 + 3) = 700 + 21 = 721', 2);
  addMc_(form, '8 × 96. Break 96 as a difference. Which is correct?', ['8 × (100 − 4) = 800 − 32 = 768', '8 × (100 − 4) = 800 − 4 = 796', '8 × (90 + 6) = 720 + 6 = 726', '8 × (100 + 4) = 800 + 32 = 832'], '8 × (100 − 4) = 800 − 32 = 768', 2);
  addMc_(form, '6 × 108 = ?', ['648', '608', '660', '618'], '648', 1);
  addMc_(form, '9 × 95 = ?', ['855', '845', '865', '950'], '855', 1);

  form.addSectionHeaderItem().setTitle('E) Pull out the common factor');
  addMc_(form, '36 × 8 + 36 × 2. Pull out the common factor. Result?', ['36 × (8 + 2) = 360', '36 × (8 + 2) = 288', '8 × (36 + 2) = 304', '36 + 8 + 2 = 46'], '36 × (8 + 2) = 360', 2);
  addMc_(form, '15 × 14 − 15 × 4. Pull out the common factor. Result?', ['15 × (14 − 4) = 150', '15 × (14 − 4) = 140', '14 × (15 − 4) = 154', '15 − 14 − 4 = −3'], '15 × (14 − 4) = 150', 2);
  addMc_(form, '28 × 6 + 28 × 4 = ?', ['280', '168', '112', '224'], '280', 1);
  addMc_(form, '18 × 11 − 18 × 3 = ?', ['144', '162', '198', '54'], '144', 1);

  form.addSectionHeaderItem().setTitle('F) Which property in each step?');
  addMc_(form, 'Start: (24 × 15) × 5. Step: (15 × 24) × 5. Which property?', ['Commutative Property', 'Associative Property', 'Distributive Property', 'Closure Property'], 'Commutative Property', 1);
  addMc_(form, 'Next step: 15 × (24 × 5). Which property?', ['Associative Property', 'Commutative Property', 'Distributive Property', 'Additive Identity'], 'Associative Property', 1);
  addMc_(form, 'Then: 15 × 120 = 1,800. What is 24 × 5?', ['120', '100', '125', '145'], '120', 1);
  addMc_(form, 'Show that: (48 + 27) + 13 = 48 + (27 + 13). Which property?', ['Associative Property of addition', 'Commutative Property of addition', 'Distributive Property', 'Closure Property'], 'Associative Property of addition', 1);
  addMc_(form, 'Show that: (12 × 25) × 4 = 12 × (25 × 4). Which property?', ['Associative Property of multiplication', 'Commutative Property of multiplication', 'Distributive Property', 'Multiplicative Identity'], 'Associative Property of multiplication', 1);

  form.addSectionHeaderItem().setTitle('G) Prime numbers');
  addMc_(form, 'A prime number is a natural number greater than 1 that has exactly...', ['two factors: 1 and itself', 'one factor: itself', 'three factors', 'infinitely many factors'], 'two factors: 1 and itself', 1);
  addMc_(form, 'Is 17 prime or composite?', ['PRIME', 'COMPOSITE'], 'PRIME', 1);
  addMc_(form, 'Is 21 prime or composite?', ['COMPOSITE', 'PRIME'], 'COMPOSITE', 1);
  addMc_(form, 'Is 29 prime or composite?', ['PRIME', 'COMPOSITE'], 'PRIME', 1);
  addMc_(form, 'Is 33 prime or composite?', ['COMPOSITE', 'PRIME'], 'COMPOSITE', 1);
  addMc_(form, 'Is 41 prime or composite?', ['PRIME', 'COMPOSITE'], 'PRIME', 1);
  addMc_(form, 'Is 49 prime or composite?', ['COMPOSITE', 'PRIME'], 'COMPOSITE', 1);

  form.addSectionHeaderItem().setTitle('H) LCM with prime factorization');
  addMc_(form, 'LCM of 48 and 72 (prime factorization) is...', ['144', '24', '96', '216'], '144', 2);
  addMc_(form, 'LCM of 36 and 54 (prime factorization) is...', ['108', '18', '72', '162'], '108', 2);
  addMc_(form, 'LCM of 40 and 56 (prime factorization) is...', ['280', '8', '140', '320'], '280', 2);
  addMc_(form, 'LCM of 45 and 60 (prime factorization) is...', ['180', '15', '90', '120'], '180', 2);

  form.addSectionHeaderItem().setTitle('I) GCF with prime factorization');
  addMc_(form, 'GCF of 48, 60 and 84 (prime factorization) is...', ['12', '24', '6', '36'], '12', 2);
  addMc_(form, 'GCF of 24, 36 and 60 (prime factorization) is...', ['12', '6', '24', '4'], '12', 2);
  addMc_(form, 'GCF of 42, 70 and 98 (prime factorization) is...', ['14', '7', '21', '28'], '14', 2);
  addMc_(form, 'GCF of 27, 45 and 63 (prime factorization) is...', ['9', '3', '18', '27'], '9', 2);

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
}

function addMc_(form, title, options, correct, points) {
  var item = form.addMultipleChoiceItem();
  item.setTitle(title);
  item.setRequired(true);
  item.setPoints(points || 1);
  // Shuffle so the correct answer is not always first.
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
