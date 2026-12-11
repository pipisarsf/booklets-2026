// create_test2_2nd_year_integers_mc.gs
// TEST 2 - Integers (2nd year) - Google Form Quiz
// 20 multiple-choice questions. Same topics; different numbers; English level B.
// Graph context: school elevator floors (not temperature).
// Symbols: ² ³ √ ∛ × −
// Options shuffled. Titles NOT numbered.
// Paste into Codigo.gs -> Run createTest2SecondYearIntegersMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form (does not edit an old one).

function createTest2SecondYearIntegersMC() {
  var form = FormApp.create('TEST 2 - Integers (2nd year)');
  form.setDescription(
    'Review quiz for Math II – Integers (20 questions).\n' +
    'Topics: order integers, operations (+ − × ÷), powers and roots, ' +
    'read a line graph, simplify mixed expressions.\n' +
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

  // A) Order — 2
  form.addSectionHeaderItem().setTitle('A) Order integers (least to greatest)');
  addMc_(form,
    'Arrange from least to greatest: 6, (−4), 11, (−9), 0',
    ['(−9), (−4), 0, 6, 11', '(−4), (−9), 0, 6, 11', '0, (−4), (−9), 6, 11', '(−9), (−4), 6, 0, 11'],
    '(−9), (−4), 0, 6, 11', 1);
  addMc_(form,
    'Arrange from least to greatest: (−13), 5, (−1), 8, (−7)',
    ['(−13), (−7), (−1), 5, 8', '(−13), (−1), (−7), 5, 8', '(−7), (−13), (−1), 5, 8', '(−13), (−7), 5, (−1), 8'],
    '(−13), (−7), (−1), 5, 8', 1);

  // B) Operations — 7
  form.addSectionHeaderItem().setTitle('B) Integer operations');
  addMc_(form, '14 + (−6) =', ['8', '20', '−8', '6'], '8', 1);
  addMc_(form, '(−5) × (−8) =', ['40', '−40', '13', '−13'], '40', 1);
  addMc_(form, '16 − 23 =', ['−7', '7', '−39', '39'], '−7', 1);
  addMc_(form, '(−12) − (−5) =', ['−7', '7', '−17', '17'], '−7', 1);
  addMc_(form, '(−8) × (−9) =', ['72', '−72', '17', '−1'], '72', 1);
  addMc_(form, '(−24) ÷ (−6) =', ['4', '−4', '144', '18'], '4', 1);
  addMc_(form, '20 − (−9) =', ['29', '11', '−29', '−11'], '29', 1);

  // C) Powers and roots — 5
  form.addSectionHeaderItem().setTitle('C) Powers and roots');
  addMc_(form, '4² =', ['16', '8', '−16', '12'], '16', 1);
  addMc_(form, '(−6)² =', ['36', '−36', '12', '−12'], '36', 1);
  addMc_(form, '(−3)³ =', ['−27', '27', '−9', '9'], '−27', 1);
  addMc_(form, '√81 =', ['9', '−9', '40.5', '18'], '9', 1);
  addMc_(form, '∛(−64) =', ['−4', '4', '−8', '8'], '−4', 1);

  // D) Graph — 4 (new context: school elevator)
  form.addSectionHeaderItem().setTitle('D) Line graph — school elevator floors');
  form.addSectionHeaderItem().setTitle(
    'Context: The graph shows which floor the school elevator stopped on each day. ' +
    'Ground floor = 0. Floors above ground are positive. Basement floors are negative.'
  );
  addImageBlob_(form, buildElevatorLineChartBlob_(), 'Line graph: school elevator floor each day');
  addMc_(form, 'Looking at the graph: what floor on Wednesday?', ['−2', '2', '−3', '1'], '−2', 1);
  addMc_(form, 'Looking at the graph: by how many floors did it change from Monday to Wednesday?', ['5', '1', '3', '2'], '5', 1);
  addMc_(form, 'Looking at the graph: what was the HIGHEST floor?', ['5', '3', '2', '0'], '5', 1);
  addMc_(form, 'Looking at the graph: difference between the highest and lowest floors?', ['7', '5', '3', '8'], '7', 1);

  // E) Simplify — 2  (2+7+5+4+2 = 20)
  form.addSectionHeaderItem().setTitle('E) Simplify');
  addMc_(form, '2³ + √49 − (−3) =', ['18', '12', '14', '8'], '18', 1);
  addMc_(form, '(−4)² + √36 − (−5) =', ['27', '17', '15', '21'], '27', 1);

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('TOTAL_QUESTIONS: 20');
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

function addImageBlob_(form, blob, title) {
  var imageItem = form.addImageItem();
  imageItem.setTitle(title);
  imageItem.setImage(blob);
}

function buildElevatorLineChartBlob_() {
  // Mon 3, Tue 1, Wed -2, Thu 2, Fri 5, Sat 0, Sun -1
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Day')
    .addColumn(Charts.ColumnType.NUMBER, 'Floor')
    .addRow(['Mon', 3])
    .addRow(['Tue', 1])
    .addRow(['Wed', -2])
    .addRow(['Thu', 2])
    .addRow(['Fri', 5])
    .addRow(['Sat', 0])
    .addRow(['Sun', -1])
    .build();
  var chart = Charts.newLineChart()
    .setDataTable(data)
    .setTitle('School elevator floor during one week')
    .setXAxisTitle('Day')
    .setYAxisTitle('Floor (0 = ground)')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .setPointStyle(Charts.PointStyle.MEDIUM)
    .build();
  return chart.getAs('image/png').setName('elevator_floors_line_chart.png');
}
