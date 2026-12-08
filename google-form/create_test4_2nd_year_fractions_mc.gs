// create_test4_2nd_year_fractions_mc.gs
// TEST 4 - Fractions (2nd year) - Google Form Quiz
// 15 multiple-choice questions. Same topics; different numbers; English level B.
// Topics: proper / improper / mixed; improper -> mixed; PEMDAS with fractions.
// Options shuffled. Titles NOT numbered.
// Paste into Codigo.gs -> Run createTest4SecondYearFractionsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form (does not edit an old one).

function createTest4SecondYearFractionsMC() {
  var form = FormApp.create('TEST 4 - Fractions (2nd year)');
  form.setDescription(
    'Review quiz for Math II – Fractions (15 questions).\n' +
    'Topics: proper, improper and mixed numbers; convert improper to mixed; ' +
    'add, subtract, multiply and divide fractions (PEMDAS).\n' +
    'Express answers as mixed numbers when possible. All questions are multiple choice.'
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
  addMc_(form, 'Is 3/7 proper, improper or mixed?', ['Proper', 'Improper', 'Mixed'], 'Proper', 1);
  addMc_(form, 'Is 9/4 proper, improper or mixed?', ['Improper', 'Proper', 'Mixed'], 'Improper', 1);
  addMc_(form, 'Is 3 1/4 proper, improper or mixed?', ['Mixed', 'Proper', 'Improper'], 'Mixed', 1);
  addMc_(form, 'Is 11/6 proper, improper or mixed?', ['Improper', 'Proper', 'Mixed'], 'Improper', 1);
  addMc_(form, 'Is 2/9 proper, improper or mixed?', ['Proper', 'Improper', 'Mixed'], 'Proper', 1);

  // B) Improper -> mixed — 3
  form.addSectionHeaderItem().setTitle('B) Convert improper fractions to mixed numbers');
  addMc_(form, 'Convert 14/5 to a mixed number.', ['2 4/5', '2 5/4', '3 4/5', '1 4/5'], '2 4/5', 1);
  addMc_(form, 'Convert 13/4 to a mixed number.', ['3 1/4', '3 4/1', '2 1/4', '4 1/3'], '3 1/4', 1);
  addMc_(form, 'Convert 17/3 to a mixed number.', ['5 2/3', '5 3/2', '4 2/3', '6 2/3'], '5 2/3', 1);

  // C) Operations — 7
  form.addSectionHeaderItem().setTitle('C) Solve using PEMDAS (mixed number when possible)');
  addMc_(form, '9 + 5/6 =', ['9 5/6', '14/6', '9 1/6', '8 5/6'], '9 5/6', 1);
  addMc_(form, '2 1/3 + 1 1/6 =', ['3 1/2', '3 2/9', '3 1/3', '2 1/2'], '3 1/2', 1);
  addMc_(form, '(2/3) × (9/10) =', ['3/5', '18/30', '11/13', '2/10'], '3/5', 1);
  addMc_(form, '(3/4) ÷ (2/5) =', ['1 7/8', '6/20', '3/10', '15/8'], '1 7/8', 1);
  addMc_(form, '(5/6) ÷ (1/3) =', ['2 1/2', '5/18', '5/2', '5/9'], '2 1/2', 1);
  addMc_(form, '(1 3/5) × (5/8) =', ['1', '8/8', '15/40', '1 3/8'], '1', 1);
  addMc_(form, '4 1/2 − 1 1/3 × 3/4 =', ['3 1/2', '2 1/4', '4', '3 1/4'], '3 1/2', 1);

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('TOTAL_QUESTIONS: 15');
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
