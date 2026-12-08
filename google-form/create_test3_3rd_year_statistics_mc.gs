// create_test3_3rd_year_statistics_mc.gs
// TEST 3 - Statistics (3rd year) - Google Form Quiz (make-up style)
// 15 MC questions. Same themes as the paper; different numbers; English level B.
// School sustainability context (recycling, solar panels, compost).
// Paste into Codigo.gs -> Run createTest3ThirdYearStatisticsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form.

function createTest3ThirdYearStatisticsMC() {
  var form = FormApp.create('TEST 3 - Statistics (3rd year)');
  form.setDescription(
    'Review quiz for Math III – Statistics and data modeling (15 questions).\n' +
    'Topics: mean, median, mode, range; choose graph type; rates and efficiency; ' +
    'empirical probability.\n' +
    'School sustainability context. All questions are multiple choice.'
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

  // A) Recycling table — mean/median/mode/range + analysis (6)
  form.addSectionHeaderItem().setTitle('A) Recycling data — measures and analysis');
  form.addSectionHeaderItem().setTitle(
    'Use the table. Management difference = Recycled − Thrown away.'
  );
  addImageBlob_(form, buildRecyclingTableBlob_(), 'Table: paper recycled and thrown away (kg)');
  addMc_(form, 'Mean of paper recycled (kg)?', ['18', '15', '16.5', '21'], '18', 1);
  addMc_(form, 'Median of paper recycled (kg)?', ['16.5', '15', '18', '21'], '16.5', 1);
  addMc_(form, 'Mode of paper recycled (kg)?', ['15', '18', '12', '27'], '15', 1);
  addMc_(form, 'Range of paper recycled (kg)?', ['15', '12', '18', '27'], '15', 1);
  addMc_(form, 'Which year had the MOST recycled paper?', ['2025', '2023', '2021', '2020'], '2025', 1);
  addMc_(form, 'Which year had the BEST management difference (Recycled − Thrown away)?', ['2025', '2021', '2023', '2022'], '2025', 1);

  // B) Graph choice — 3
  form.addSectionHeaderItem().setTitle('B) Choose the best graph type');
  addImageBlob_(form, buildGraphChoiceTableBlob_(), 'Table: which graph fits each data type?');
  addMc_(form, 'Best graph for school electricity use month by month over one year?',
    ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'], 'LINE GRAPH', 1);
  addMc_(form, 'Best graph for percent share of waste types (plastic, organic, paper, other) in one day?',
    ['PIE CHART', 'LINE GRAPH', 'BAR GRAPH'], 'PIE CHART', 1);
  addMc_(form, 'Best graph to compare monthly PET bottles recycled vs aluminum cans recycled?',
    ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'], 'BAR GRAPH', 1);

  // C) Solar panels — 3
  form.addSectionHeaderItem().setTitle('C) Solar panels — rates and net efficiency');
  form.addSectionHeaderItem().setTitle(
    'Use the table. Generation rate = energy ÷ hours. Loss rate = loss ÷ hours. ' +
    'Net efficiency = generation rate − loss rate.'
  );
  addImageBlob_(form, buildSolarTableBlob_(), 'Table: solar panel test data');
  addMc_(form, 'Generation rate of Panel A (kW per hour)?', ['0.625', '0.4', '0.5', '0.15'], '0.625', 1);
  addMc_(form, 'Net efficiency of Panel A?', ['0.5', '0.25', '0.625', '0.125'], '0.5', 1);
  addMc_(form, 'Which panel is better for the school (higher net efficiency)?',
    ['Panel A', 'Panel B', 'They are equal', 'Impossible to tell'], 'Panel A', 1);

  // D) Compost + probability — 3
  form.addSectionHeaderItem().setTitle('D) Compost week and probability');
  form.addSectionHeaderItem().setTitle('Use the compost table for the mean and the mode.');
  addImageBlob_(form, buildCompostTableBlob_(), 'Table: organic waste to compost (kg) by day');
  addMc_(form, 'Mean daily compost (kg)?', ['12', '11', '13', '9'], '12', 1);
  addMc_(form, 'Mode of the compost data (kg)?', ['11', '13', '12', '16'], '11', 1);
  addMc_(form,
    'In 100 audited days, 18 days had zero waste. Empirical probability of a zero-waste day?',
    ['18/100 = 0.18 = 18%', '18/100 = 0.18 = 1.8%', '18/82 ≈ 0.22 = 22%', '82/100 = 0.82 = 82%'],
    '18/100 = 0.18 = 18%', 1);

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

function buildRecyclingTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Year')
    .addColumn(Charts.ColumnType.NUMBER, 'Recycled (kg)')
    .addColumn(Charts.ColumnType.NUMBER, 'Thrown away (kg)')
    .addRow(['2020', 12, 14])
    .addRow(['2021', 18, 9])
    .addRow(['2022', 15, 11])
    .addRow(['2023', 21, 13])
    .addRow(['2024', 15, 16])
    .addRow(['2025', 27, 8])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(560, 240)
    .build();
  return chart.getAs('image/png').setName('recycling_table.png');
}

function buildGraphChoiceTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Data to show')
    .addColumn(Charts.ColumnType.STRING, 'Choose graph')
    .addRow(['Electricity use month by month (1 year)', 'LINE / BAR / PIE ?'])
    .addRow(['Percent share of waste types in one day', 'LINE / BAR / PIE ?'])
    .addRow(['Monthly PET bottles vs aluminum cans', 'LINE / BAR / PIE ?'])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(620, 140)
    .build();
  return chart.getAs('image/png').setName('graph_choice_table.png');
}

function buildSolarTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Metric')
    .addColumn(Charts.ColumnType.NUMBER, 'Panel A')
    .addColumn(Charts.ColumnType.NUMBER, 'Panel B')
    .addRow(['Active hours', 24, 30])
    .addRow(['Energy generated (kW)', 15, 12])
    .addRow(['Heat loss (kW)', 3, 4.5])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(520, 160)
    .build();
  return chart.getAs('image/png').setName('solar_table.png');
}

function buildCompostTableBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Day')
    .addColumn(Charts.ColumnType.NUMBER, 'Organic waste (kg)')
    .addRow(['Mon', 9])
    .addRow(['Tue', 11])
    .addRow(['Wed', 11])
    .addRow(['Thu', 13])
    .addRow(['Fri', 11])
    .addRow(['Sat', 16])
    .addRow(['Sun', 13])
    .build();
  var chart = Charts.newTableChart()
    .setDataTable(data)
    .setDimensions(420, 260)
    .build();
  return chart.getAs('image/png').setName('compost_table.png');
}
