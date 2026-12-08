// create_test3_3rd_year_statistics_mc.gs
// TEST 3 - Statistics (3rd year) - Google Form Quiz (make-up)
// Based on test_4_-_make_up.docx (English Statistics make-up).
// Data in tables when possible. Options shuffled. Titles NOT numbered.
// Paste into Codigo.gs -> Run createTest3ThirdYearStatisticsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form.

function createTest3ThirdYearStatisticsMC() {
  var form = FormApp.create('TEST 3 - Statistics (3rd year) Make-up');
  form.setDescription(
    'Our school started a recycling project to use resources better. ' +
    'Students record paper recycled each term, choose good graphs for school data, ' +
    'and compare solar panels that make green electricity for the school. ' +
    'In this quiz you will read the tables, calculate mean, median, mode and range, ' +
    'match graph types, and decide which panel is more efficient.\n\n' +
    '15 multiple-choice questions. English level B.'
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

  // A) Recycling dataset — 5
  form.addSectionHeaderItem().setTitle('A) Paper recycling by term');
  form.addSectionHeaderItem().setTitle(
    'The school environmental club monitored paper recycling (kg) over 5 terms ' +
    'to measure the impact of an awareness campaign. Use the table.'
  );
  addImageBlob_(form, buildTermsRecyclingTableBlob_(), 'Table: paper collected by term (kg)');
  addMc_(form, 'Mean collection amount (kg)?', ['20', '18', '15', '22'], '20', 1);
  addMc_(form, 'Median of the dataset (kg)?', ['18', '15', '20', '22'], '18', 1);
  addMc_(form, 'Mode of the dataset (kg)?', ['15', '18', '22', '30'], '15', 1);
  addMc_(form, 'Range of paper recycling (kg)?', ['15', '10', '18', '30'], '15', 1);
  addMc_(form, 'Which term collected the MOST paper?', ['Term 5', 'Term 2', 'Term 3', 'Term 1'], 'Term 5', 1);

  // B) Graph matching — 3
  form.addSectionHeaderItem().setTitle('B) Match the best chart type');
  addImageBlob_(form, buildScenarioTableBlob_(), 'Table: analytical scenarios');
  addMc_(form,
    'Comparing total kg of plastic bottles vs aluminum cans recycled side-by-side across grades 1 to 5. Best chart?',
    ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'], 'BAR GRAPH', 1);
  addMc_(form,
    'Percentage breakdown of daily waste categories (organic, paper, plastic) making up 100% of school garbage. Best chart?',
    ['PIE CHART', 'BAR GRAPH', 'LINE GRAPH'], 'PIE CHART', 1);
  addMc_(form,
    'Tracking weekly changes in electricity consumption (kWh) over three months to see trends. Best chart?',
    ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'], 'LINE GRAPH', 1);

  // C) Solar panels — 4
  form.addSectionHeaderItem().setTitle('C) Solar panels — ratios and net efficiency');
  form.addSectionHeaderItem().setTitle(
    'Use the table. Generation ratio = electricity generated ÷ active hours. ' +
    'Loss ratio = electricity lost ÷ active hours. ' +
    'Net efficiency = generation ratio − loss ratio.'
  );
  addImageBlob_(form, buildSolarXYTableBlob_(), 'Table: solar panel audit (Model X and Model Y)');
  addMc_(form, 'Generation ratio per hour for Model X?', ['0.8', '0.5', '0.1', '0.7'], '0.8', 1);
  addMc_(form, 'Generation ratio per hour for Model Y?', ['0.5', '0.8', '0.083', '0.417'], '0.5', 1);
  addMc_(form, 'Loss ratio per hour for Model X?', ['0.1', '0.8', '0.083', '1'], '0.1', 1);
  addMc_(form, 'Net efficiency: which model is the better school investment?',
    ['Model X (net 0.7)', 'Model Y (net about 0.42)', 'They are equal', 'Model Y (net 0.7)'],
    'Model X (net 0.7)', 1);

  // Extra short item to keep 15? Currently 5+3+4=12. Add 3 more aligned with make-up depth.
  form.addSectionHeaderItem().setTitle('D) Quick check');
  addMc_(form, 'Loss ratio per hour for Model Y is closest to...', ['0.083', '0.1', '0.5', '1'], '0.083', 1);
  addMc_(form, 'For the recycling dataset, how many terms are in the sample (N)?', ['5', '4', '6', '15'], '5', 1);
  addMc_(form, 'Why is a pie chart useful for waste categories that add to 100%?',
    ['It shows each part of the whole', 'It shows change over time', 'It compares two bars side by side', 'It only works for one number'],
    'It shows each part of the whole', 1);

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

function addImageBlob_(form, blob, title) {
  var imageItem = form.addImageItem();
  imageItem.setTitle(title);
  imageItem.setImage(blob);
}

function buildTermsRecyclingTableBlob_() {
  // Dataset from make-up: 15, 22, 18, 15, 30
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Term')
    .addColumn(Charts.ColumnType.NUMBER, 'Paper collected (kg)')
    .addRow(['Term 1', 15])
    .addRow(['Term 2', 22])
    .addRow(['Term 3', 18])
    .addRow(['Term 4', 15])
    .addRow(['Term 5', 30])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(420, 220)
    .build();
  return chart.getAs('image/png').setName('terms_recycling_table.png');
}

function buildScenarioTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Scenario')
    .addColumn(Charts.ColumnType.STRING, 'Choose')
    .addRow(['Plastic bottles vs aluminum cans by grade', 'BAR / LINE / PIE ?'])
    .addRow(['% daily waste categories (100% total)', 'BAR / LINE / PIE ?'])
    .addRow(['Weekly electricity use over 3 months', 'BAR / LINE / PIE ?'])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(640, 140)
    .build();
  return chart.getAs('image/png').setName('scenario_table.png');
}

function buildSolarXYTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Solar panel model')
    .addColumn(Charts.ColumnType.NUMBER, 'Active hours (h)')
    .addColumn(Charts.ColumnType.NUMBER, 'Generated (kWh)')
    .addColumn(Charts.ColumnType.NUMBER, 'Lost (kWh)')
    .addRow(['Model X', 10, 8, 1])
    .addRow(['Model Y', 12, 6, 1])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(620, 120)
    .build();
  return chart.getAs('image/png').setName('solar_xy_table.png');
}
