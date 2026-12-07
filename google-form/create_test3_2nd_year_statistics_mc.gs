// create_test3_2nd_year_statistics_mc.gs
// TEST 3 - Statistics (2nd year) - Google Form Quiz
// 15 multiple-choice questions. Same topics; different numbers; English level B.
// School contexts (not the same as the paper volleyball/weekend examples).
// Embeds a line chart and a pie chart (Charts service -> PNG).
// Options shuffled. Titles NOT numbered.
// Paste into Codigo.gs -> Run createTest3SecondYearStatisticsMC
// Tip: paste from .gs / GitHub raw (UTF-8), NOT from a Google Doc
// Each run creates a NEW form (does not edit an old one).

function createTest3SecondYearStatisticsMC() {
  var form = FormApp.create('TEST 3 - Statistics (2nd year)');
  form.setDescription(
    'Review quiz for Math II – Statistics (15 questions).\n' +
    'Topics: mean, median, mode, range; choose graph type; read a line graph; read a pie chart.\n' +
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

  // A) Mean / median / mode / range — 4
  form.addSectionHeaderItem().setTitle('A) Mean, median, mode, range');
  form.addSectionHeaderItem().setTitle(
    'A science club recorded these points in 9 meetings: 10 – 14 – 12 – 16 – 14 – 18 – 11 – 14 – 17'
  );
  addMc_(form, 'What is the mean of the science club points?', ['14', '13', '15', '12'], '14', 1);
  addMc_(form, 'What is the median of the science club points?', ['14', '12', '16', '11'], '14', 1);
  addMc_(form, 'What is the mode of the science club points?', ['14', '12', '16', '18'], '14', 1);
  addMc_(form, 'What is the range of the science club points?', ['8', '7', '9', '18'], '8', 1);

  // B) Choose graph — 2
  form.addSectionHeaderItem().setTitle('B) Choose the best graph type');
  addMc_(form,
    'Best graph to compare how many students joined Music, Sports, Art, Reading, and Gaming clubs?',
    ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'],
    'BAR GRAPH', 1);
  addMc_(form,
    'Best graph to show library visits by a class from January to June?',
    ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'],
    'LINE GRAPH', 1);

  // C) Line graph — 4
  form.addSectionHeaderItem().setTitle('C) Analyze the LINE GRAPH — library visits');
  form.addSectionHeaderItem().setTitle(
    'Context: A class counted how many times students visited the school library each month.'
  );
  addImageBlob_(form, buildLibraryVisitsLineChartBlob_(), 'Line graph: library visits by month');
  addMc_(form, 'Looking at the line graph: in which month were there the MOST visits?', ['May', 'April', 'June', 'February'], 'May', 1);
  addMc_(form, 'Looking at the line graph: about how many visits in May?', ['12', '10', '9', '8'], '12', 1);
  addMc_(form, 'Looking at the line graph: between which two consecutive months did visits decrease?', ['May to June', 'January to February', 'March to April', 'April to May'], 'May to June', 1);
  addMc_(form, 'Looking at the line graph: visits in January were...', ['5', '6', '8', '9'], '5', 1);

  // D) Pie chart — 4
  form.addSectionHeaderItem().setTitle('D) Analyze the PIE CHART — free time after school');
  addImageBlob_(form, buildFreeTimePieChartBlob_(), 'Pie chart: free time after school');
  addMc_(form, 'Looking at the pie chart: what percentage is Sports?', ['28%', '22%', '20%', '18%'], '28%', 1);
  addMc_(form, 'Looking at the pie chart: which activity is the SMALLEST part?', ['Other', 'Games', 'Music', 'Reading'], 'Other', 1);
  addMc_(form, 'Looking at the pie chart: what percentage is NOT Sports?', ['72%', '28%', '78%', '40%'], '72%', 1);
  addMc_(form, 'Looking at the pie chart: which two activities together are 40%?', ['Reading and Games', 'Sports and Other', 'Music and Games', 'Sports and Music'], 'Reading and Games', 1);

  // E) Conceptual — 1
  form.addSectionHeaderItem().setTitle('E) Think about the measures');
  addMc_(form,
    'Data: 10 – 12 – 11 – 12 – 13 – 12 – 14 – 15 – 27. A student says: “The mean is the best value because it uses all the results.” What is the best reply?',
    [
      'Disagree — one high score (27) pulls the mean up; the median/mode better show a typical result',
      'Agree — the mean is always the only useful measure',
      'Agree — the mode never matters',
      'Disagree — you should never use the mean'
    ],
    'Disagree — one high score (27) pulls the mean up; the median/mode better show a typical result',
    1);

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

function buildLibraryVisitsLineChartBlob_() {
  // Jan 5, Feb 8, Mar 6, Apr 10, May 12, Jun 9
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Month')
    .addColumn(Charts.ColumnType.NUMBER, 'Visits')
    .addRow(['Jan', 5])
    .addRow(['Feb', 8])
    .addRow(['Mar', 6])
    .addRow(['Apr', 10])
    .addRow(['May', 12])
    .addRow(['Jun', 9])
    .build();
  var chart = Charts.newLineChart()
    .setDataTable(data)
    .setTitle('Library visits by a class')
    .setXAxisTitle('Month')
    .setYAxisTitle('Visits')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .setPointStyle(Charts.PointStyle.MEDIUM)
    .build();
  return chart.getAs('image/png').setName('library_visits_line_chart.png');
}

function buildFreeTimePieChartBlob_() {
  // Sports 28, Reading 22, Music 20, Games 18, Other 12 (total 100)
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Activity')
    .addColumn(Charts.ColumnType.NUMBER, 'Percent')
    .addRow(['Music', 20])
    .addRow(['Sports', 28])
    .addRow(['Other', 12])
    .addRow(['Reading', 22])
    .addRow(['Games', 18])
    .build();
  var chart = Charts.newPieChart()
    .setDataTable(data)
    .setTitle('Free time after school')
    .setLegendPosition(Charts.Position.RIGHT)
    .setOption('pieSliceText', 'percentage')
    .setDimensions(700, 420)
    .build();
  return chart.getAs('image/png').setName('free_time_pie_chart.png');
}
