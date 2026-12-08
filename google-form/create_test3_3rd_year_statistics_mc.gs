// create_test3_3rd_year_statistics_mc.gs
// TEST 3 - Statistics (3rd year) - Google Form Quiz (make-up)
// Same skills as the paper make-up; NEW school context (cafeteria / healthy snacks).
// NOT the recycling/solar wording from the original. Data in tables.
// Paste into Codigo.gs -> Run createTest3ThirdYearStatisticsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form.

function createTest3ThirdYearStatisticsMC() {
  var form = FormApp.create('TEST 3 - Statistics (3rd year) Make-up');
  form.setDescription(
    'Our school cafeteria started a healthy-snack project. ' +
    'Students count fruit portions sold each term, choose good graphs for cafeteria data, ' +
    'and compare two drink machines in the lunch hall. ' +
    'In this quiz you will read the tables, calculate mean, median, mode and range, ' +
    'match graph types, and decide which machine works better for the school.\n\n' +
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

  // A) Fruit portions by term — same skills, new numbers/context
  form.addSectionHeaderItem().setTitle('A) Healthy snacks by term');
  form.addSectionHeaderItem().setTitle(
    'The cafeteria club recorded fruit portions sold over 5 terms after a healthy-eating campaign. Use the table.'
  );
  addImageBlob_(form, buildFruitTermsTableBlob_(), 'Table: fruit portions sold by term');
  addMc_(form, 'Mean number of fruit portions?', ['20', '19', '16', '23'], '20', 1);
  addMc_(form, 'Median of the dataset?', ['19', '16', '20', '23'], '19', 1);
  addMc_(form, 'Mode of the dataset?', ['16', '19', '23', '26'], '16', 1);
  addMc_(form, 'Range of fruit portions sold?', ['10', '15', '16', '26'], '10', 1);
  addMc_(form, 'Which term sold the MOST fruit portions?', ['Term 5', 'Term 2', 'Term 3', 'Term 1'], 'Term 5', 1);

  // B) Graph matching — cafeteria scenarios
  form.addSectionHeaderItem().setTitle('B) Match the best chart type');
  addImageBlob_(form, buildCafeteriaScenarioTableBlob_(), 'Table: cafeteria data scenarios');
  addMc_(form,
    'Comparing juice cups vs water bottles sold side-by-side across grades 1 to 5. Best chart?',
    ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'], 'BAR GRAPH', 1);
  addMc_(form,
    'Percentage breakdown of lunch choices (pasta, salad, sandwich) making up 100% of orders. Best chart?',
    ['PIE CHART', 'BAR GRAPH', 'LINE GRAPH'], 'PIE CHART', 1);
  addMc_(form,
    'Tracking weekly changes in milk cartons sold over three months to see trends. Best chart?',
    ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'], 'LINE GRAPH', 1);

  // C) Two drink machines — same ratio skills, new context/numbers
  form.addSectionHeaderItem().setTitle('C) Drink machines — ratios and net efficiency');
  form.addSectionHeaderItem().setTitle(
    'Use the table. Serving ratio = cups served ÷ active hours. ' +
    'Waste ratio = cups wasted ÷ active hours. ' +
    'Net efficiency = serving ratio − waste ratio.'
  );
  addImageBlob_(form, buildDrinkMachineTableBlob_(), 'Table: drink machine audit (Machine A and Machine B)');
  addMc_(form, 'Serving ratio per hour for Machine A?', ['0.9', '0.6', '0.1', '0.8'], '0.9', 1);
  addMc_(form, 'Serving ratio per hour for Machine B?', ['0.6', '0.9', '0.1', '0.5'], '0.6', 1);
  addMc_(form, 'Waste ratio per hour for Machine A?', ['0.1', '0.9', '0.08', '2'], '0.1', 1);
  addMc_(form, 'Net efficiency: which machine is better for the school?',
    ['Machine A (net 0.8)', 'Machine B (net 0.5)', 'They are equal', 'Machine B (net 0.8)'],
    'Machine A (net 0.8)', 1);

  form.addSectionHeaderItem().setTitle('D) Quick check');
  addMc_(form, 'Waste ratio per hour for Machine B is...', ['0.1', '0.6', '0.5', '2.5'], '0.1', 1);
  addMc_(form, 'For the fruit dataset, how many terms are in the sample (N)?', ['5', '4', '6', '16'], '5', 1);
  addMc_(form, 'Why is a pie chart useful for lunch choices that add to 100%?',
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

function buildFruitTermsTableBlob_() {
  // New numbers: 16, 23, 19, 16, 26 (mean 20, median 19, mode 16, range 10)
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Term')
    .addColumn(Charts.ColumnType.NUMBER, 'Fruit portions sold')
    .addRow(['Term 1', 16])
    .addRow(['Term 2', 23])
    .addRow(['Term 3', 19])
    .addRow(['Term 4', 16])
    .addRow(['Term 5', 26])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(420, 220)
    .build();
  return chart.getAs('image/png').setName('fruit_terms_table.png');
}

function buildCafeteriaScenarioTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Scenario')
    .addColumn(Charts.ColumnType.STRING, 'Choose')
    .addRow(['Juice cups vs water bottles by grade', 'BAR / LINE / PIE ?'])
    .addRow(['% lunch choices (pasta, salad, sandwich)', 'BAR / LINE / PIE ?'])
    .addRow(['Weekly milk cartons sold over 3 months', 'BAR / LINE / PIE ?'])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(640, 140)
    .build();
  return chart.getAs('image/png').setName('cafeteria_scenario_table.png');
}

function buildDrinkMachineTableBlob_() {
  // Machine A: 20 h, 18 served, 2 wasted → 0.9, 0.1, net 0.8
  // Machine B: 25 h, 15 served, 2.5 wasted → 0.6, 0.1, net 0.5
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Drink machine')
    .addColumn(Charts.ColumnType.NUMBER, 'Active hours (h)')
    .addColumn(Charts.ColumnType.NUMBER, 'Cups served')
    .addColumn(Charts.ColumnType.NUMBER, 'Cups wasted')
    .addRow(['Machine A', 20, 18, 2])
    .addRow(['Machine B', 25, 15, 2.5])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(620, 120)
    .build();
  return chart.getAs('image/png').setName('drink_machine_table.png');
}
