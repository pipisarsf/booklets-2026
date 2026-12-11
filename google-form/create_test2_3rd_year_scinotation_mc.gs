// create_test2_3rd_year_scinotation_mc.gs
// TEST 2 - Scientific Notation (3rd year) - Google Form Quiz
// 20 MC questions. Same topics; different numbers; English level B.
// Topics: order decimals, place value, sci notation, ordinary form, operations, compare.
// Powers use Unicode: 10⁶ 10⁻³ . Options shuffled. Titles NOT numbered.
// Paste into Codigo.gs -> Run createTest2ThirdYearSciNotationMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form.

function createTest2ThirdYearSciNotationMC() {
  var form = FormApp.create('TEST 2 - Scientific Notation (3rd year)');
  form.setDescription(
    'Review quiz for Math III – Decimal numbers, place value and scientific notation (20 questions).\n' +
    'Write powers of ten like 10⁶ or 10⁻³. Answers in scientific notation use the form a × 10ⁿ ' +
    '(1 ≤ a < 10).\n' +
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
  course.setChoiceValues(['3rd A', '3rd B']);
  course.setRequired(true);

  // A) Order — 2
  form.addSectionHeaderItem().setTitle('A) Order decimals (smallest to greatest)');
  addMc_(form, 'Order from smallest to greatest: 2.67; 2.607; 2.7; 2.067',
    ['2.067; 2.607; 2.67; 2.7', '2.067; 2.67; 2.607; 2.7', '2.607; 2.067; 2.67; 2.7', '2.7; 2.67; 2.607; 2.067'],
    '2.067; 2.607; 2.67; 2.7', 1);
  addMc_(form, 'Order from smallest to greatest: 0.7; 0.07; 0.707; 0.77',
    ['0.07; 0.7; 0.707; 0.77', '0.07; 0.707; 0.7; 0.77', '0.7; 0.07; 0.707; 0.77', '0.07; 0.77; 0.7; 0.707'],
    '0.07; 0.7; 0.707; 0.77', 1);

  // B) Place value — 3
  form.addSectionHeaderItem().setTitle('B) Place value');
  addMc_(form, 'In 58.34, what is the place value of the digit 3?',
    ['Tenths (0.3)', 'Hundredths (0.03)', 'Ones (3)', 'Tens (30)'], 'Tenths (0.3)', 1);
  addMc_(form, 'In 6.052, what is the place value of the digit 5?',
    ['Hundredths (0.05)', 'Tenths (0.5)', 'Thousandths (0.005)', 'Ones (5)'], 'Hundredths (0.05)', 1);
  addMc_(form, 'In 0.418, what is the place value of the digit 4?',
    ['Tenths (0.4)', 'Hundredths (0.04)', 'Thousandths (0.004)', 'Ones (4)'], 'Tenths (0.4)', 1);

  // C) To scientific notation — 4
  form.addSectionHeaderItem().setTitle('C) Write in scientific notation');
  addMc_(form, 'Write 3,600,000 in scientific notation.',
    [sci_(3.6, 6), sci_(36, 5), sci_(3.6, 5), sci_(0.36, 7)], sci_(3.6, 6), 1);
  addMc_(form, 'Write 0.00048 in scientific notation.',
    [sci_(4.8, -4), sci_(48, -5), sci_(4.8, -3), sci_(0.48, -3)], sci_(4.8, -4), 1);
  addMc_(form, 'Write 85,200 in scientific notation.',
    [sci_(8.52, 4), sci_(85.2, 3), sci_(8.52, 3), sci_(8.5, 4)], sci_(8.52, 4), 1);
  addMc_(form, 'Write 0.0071 in scientific notation.',
    [sci_(7.1, -3), sci_(71, -4), sci_(7.1, -2), sci_(0.71, -2)], sci_(7.1, -3), 1);

  // D) Ordinary form — 3
  form.addSectionHeaderItem().setTitle('D) Write in ordinary form');
  addMc_(form, 'Write ' + sci_(4.6, 5) + ' in ordinary form.',
    ['460,000', '46,000', '4,600,000', '0.000046'], '460,000', 1);
  addMc_(form, 'Write ' + sci_(5.3, -3) + ' in ordinary form.',
    ['0.0053', '0.053', '0.00053', '5,300'], '0.0053', 1);
  addMc_(form, 'Write ' + sci_(7.25, 6) + ' in ordinary form.',
    ['7,250,000', '725,000', '72,500,000', '0.00000725'], '7,250,000', 1);

  // E) Operations — 5
  form.addSectionHeaderItem().setTitle('E) Operations with scientific notation');
  addMc_(form, '(' + sci_(5, 4) + ') + (' + sci_(3, 4) + ') =',
    [sci_(8, 4), sci_(8, 8), sci_(15, 4), sci_(8, 5)], sci_(8, 4), 1);
  addMc_(form, '(' + sci_(6, 3) + ') − (' + sci_(2, 4) + ') =',
    [sci_(-1.4, 4), sci_(4, 3), sci_(-1.4, 3), sci_(4, 4)], sci_(-1.4, 4), 1);
  addMc_(form, '(' + sci_(3, 4) + ') + (' + sci_(5, 3) + ') =',
    [sci_(3.5, 4), sci_(8, 7), sci_(3.5, 3), sci_(8, 4)], sci_(3.5, 4), 1);
  addMc_(form, '(' + sci_(5, 6) + ') × (' + sci_(3, 2) + ') =',
    [sci_(1.5, 9), sci_(15, 8), sci_(1.5, 8), sci_(8, 8)], sci_(1.5, 9), 1);
  addMc_(form, '(' + sci_(9, -3) + ') ÷ (' + sci_(3, 4) + ') =',
    [sci_(3, -7), sci_(3, -1), sci_(27, -7), sci_(3, 1)], sci_(3, -7), 1);

  // F) Context — 3 (school/space theme, different numbers from paper)
  form.addSectionHeaderItem().setTitle('F) Distance problem');
  form.addSectionHeaderItem().setTitle(
    'Context: The distance from Earth to the Moon is about 384,000 km.'
  );
  addMc_(form, 'Write 384,000 in scientific notation.',
    [sci_(3.84, 5), sci_(3.84, 4), sci_(38.4, 4), sci_(384, 3)], sci_(3.84, 5), 1);
  addMc_(form, 'Another distance is ' + sci_(2.1, 6) + ' km. Which distance is greater?',
    [sci_(2.1, 6) + ' km', '384,000 km', 'They are equal', 'Impossible to tell'],
    sci_(2.1, 6) + ' km', 1);
  addMc_(form, 'How many times greater is ' + sci_(2.1, 6) + ' than 384,000 (about)?',
    ['About 5 times', 'About 2 times', 'About 10 times', 'About 50 times'], 'About 5 times', 1);

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('TOTAL_QUESTIONS: 20');
}

function sci_(a, n) {
  return String(a) + ' × 10' + toSuper_(String(n));
}

function toSuper_(s) {
  var map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  return String(s).split('').map(function (ch) { return map[ch] || ch; }).join('');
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
