// create_test4_2nd_year_fractions_mc.gs
// TEST 4 - Fractions (2nd year) - Google Form Quiz
// 15 MC questions. Fractions shown "upright" with Unicode: ³⁄₇ , mixed 2 ⁴⁄₅
// Paste into Codigo.gs -> Run createTest4SecondYearFractionsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form (does not edit an old one).

function createTest4SecondYearFractionsMC() {
  var form = FormApp.create('TEST 4 - Fractions (2nd year)');
  form.setDescription(
    'Review quiz for Math II – Fractions (15 questions).\n' +
    'Topics: proper, improper and mixed numbers; convert improper to mixed; ' +
    'add, subtract, multiply and divide fractions (PEMDAS, including parentheses).\n\n' +
    'How to READ the fractions in this form:\n' +
    '• Upright fraction: ³⁄₇ means 3 over 7 (numerator on top, denominator below).\n' +
    '• Mixed number: 2 ⁴⁄₅ means 2 and 4/5.\n' +
    '• Multiplication uses × and division uses ÷.\n\n' +
    'How to WRITE a valid answer (if you type elsewhere / on paper):\n' +
    '• Proper/improper: 3/7 or 9/4\n' +
    '• Mixed: whole number, space, then fraction — example: 2 4/5 (NOT 24/5).\n' +
    '• Prefer a mixed number when the result is improper (example: 15/8 → 1 7/8).\n' +
    '• Simplify when possible (example: 18/30 → 3/5).\n\n' +
    'In this Form, choose the matching multiple-choice option.'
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

  // A) Classify — 5
  form.addSectionHeaderItem().setTitle('A) Proper, improper or mixed');
  addMc_(form, 'Is ' + F_(3, 7) + ' proper, improper or mixed?', ['Proper', 'Improper', 'Mixed'], 'Proper', 1);
  addMc_(form, 'Is ' + F_(9, 4) + ' proper, improper or mixed?', ['Improper', 'Proper', 'Mixed'], 'Improper', 1);
  addMc_(form, 'Is ' + M_(3, 1, 4) + ' proper, improper or mixed?', ['Mixed', 'Proper', 'Improper'], 'Mixed', 1);
  addMc_(form, 'Is ' + F_(11, 6) + ' proper, improper or mixed?', ['Improper', 'Proper', 'Mixed'], 'Improper', 1);
  addMc_(form, 'Is ' + F_(2, 9) + ' proper, improper or mixed?', ['Proper', 'Improper', 'Mixed'], 'Proper', 1);

  // B) Improper -> mixed — 3
  form.addSectionHeaderItem().setTitle('B) Convert improper fractions to mixed numbers');
  addMc_(form, 'Convert ' + F_(14, 5) + ' to a mixed number.',
    [M_(2, 4, 5), M_(2, 5, 4), M_(3, 4, 5), M_(1, 4, 5)], M_(2, 4, 5), 1);
  addMc_(form, 'Convert ' + F_(13, 4) + ' to a mixed number.',
    [M_(3, 1, 4), M_(3, 4, 1), M_(2, 1, 4), M_(4, 1, 3)], M_(3, 1, 4), 1);
  addMc_(form, 'Convert ' + F_(17, 3) + ' to a mixed number.',
    [M_(5, 2, 3), M_(5, 3, 2), M_(4, 2, 3), M_(6, 2, 3)], M_(5, 2, 3), 1);

  // C) Operations — 7 (more complex, like the paper; includes parentheses)
  form.addSectionHeaderItem().setTitle('C) Solve using PEMDAS (mixed number when possible)');
  addMc_(form, '8 + ' + M_(5, 2, 3) + ' =',
    [M_(13, 2, 3), M_(13, 1, 3), M_(12, 2, 3), '40/3'], M_(13, 2, 3), 1);
  addMc_(form, M_(3, 1, 4) + ' − ' + M_(2, 1, 3) + ' + ' + M_(4, 1, 6) + ' =',
    [M_(5, 1, 12), M_(5, 1, 6), M_(4, 1, 12), M_(5, 5, 12)], M_(5, 1, 12), 1);
  addMc_(form, M_(4, 1, 5) + ' − ' + M_(2, 1, 10) + ' + ' + M_(3, 3, 5) + ' =',
    [M_(5, 7, 10), M_(5, 3, 10), M_(6, 1, 10), M_(5, 1, 5)], M_(5, 7, 10), 1);
  addMc_(form, M_(3, 1, 5) + ' × ' + F_(5, 6) + ' =',
    [M_(2, 2, 3), M_(3, 1, 6), '16/6', M_(2, 1, 3)], M_(2, 2, 3), 1);
  addMc_(form, '(' + M_(2, 1, 4) + ' + ' + M_(1, 1, 2) + ') × ' + F_(2, 3) + ' =',
    [M_(2, 1, 2), M_(2, 1, 4), '15/4', M_(3, 1, 2)], M_(2, 1, 2), 1);
  addMc_(form, M_(5, 1, 3) + ' − ' + M_(1, 1, 2) + ' × ' + F_(2, 3) + ' =',
    [M_(4, 1, 3), M_(2, 5, 6), M_(4, 2, 3), M_(3, 1, 3)], M_(4, 1, 3), 1);
  addMc_(form, '(' + M_(5, 1, 2) + ' − ' + M_(2, 1, 4) + ') ÷ ' + M_(1, 1, 4) + ' =',
    [M_(2, 3, 5), M_(2, 1, 5), '13/4', M_(3, 1, 5)], M_(2, 3, 5), 1);

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('TOTAL_QUESTIONS: 15');
}

// Upright fraction: ³⁄₇
function F_(num, den) {
  return toSuper_(String(num)) + '⁄' + toSub_(String(den));
}

// Mixed number: 2 ⁴⁄₅
function M_(whole, num, den) {
  return String(whole) + ' ' + F_(num, den);
}

function toSuper_(s) {
  var map = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
  return String(s).split('').map(function (ch) { return map[ch] || ch; }).join('');
}

function toSub_(s) {
  var map = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '-': '₋' };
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
