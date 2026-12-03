// TEST 3 - Statistics with graphs (charts generated inside Apps Script)
// No Drive file IDs needed.
// 1. script.google.com -> New project
// 2. Delete ALL of Codigo.gs and paste THIS whole file
// 3. Run createTest3QuizWithGraphs -> Authorize
// 4. Copy EDIT / RESPOND from the log

function createTest3QuizWithGraphs() {
  var form = FormApp.create('TEST 3 - Statistics with graphs (1st year)');
  form.setDescription(
    'Statistics review: classify data, read tables and graphs, choose graph types.\n' +
    'Some questions show a chart image. One task asks you to upload a photo of a bar graph you drew.'
  );
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setConfirmationMessage('Thanks! Uploaded graphs are reviewed by the teacher.');

  form.addTextItem().setTitle('Full name').setRequired(true);
  var course = form.addListItem();
  course.setTitle('Course');
  course.setChoiceValues(['1st A', '1st B']);
  course.setRequired(true);

  form.addSectionHeaderItem().setTitle('A) Qualitative or Quantitative');
  addMc_(form, 'Game title played (e.g., Minecraft) is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUALITATIVE', 1);
  addMc_(form, 'Number of active players on a stream is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUANTITATIVE', 1);
  addMc_(form, 'Primary gaming platform (Console, PC, Mobile) is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUALITATIVE', 1);
  addMc_(form, 'Internet speed in Mbps is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUANTITATIVE', 1);

  form.addSectionHeaderItem().setTitle('B) Discrete or Continuous');
  addMc_(form, 'Number of gold coins collected is...', ['DISCRETE', 'CONTINUOUS'], 'DISCRETE', 1);
  addMc_(form, 'GPU temperature in degrees C is...', ['DISCRETE', 'CONTINUOUS'], 'CONTINUOUS', 1);
  addMc_(form, 'Precise time to finish a level (seconds) is...', ['DISCRETE', 'CONTINUOUS'], 'CONTINUOUS', 1);
  addMc_(form, 'Number of yellow warning strikes is...', ['DISCRETE', 'CONTINUOUS'], 'DISCRETE', 1);

  form.addSectionHeaderItem().setTitle('C) Table - Alex points');
  form.addSectionHeaderItem().setTitle(
    'Alex scores: Fortnite 250, Minecraft 120, Fall Guys 380, Roblox 250, Rocket League 450'
  );
  addMc_(form, 'Total points in all five sessions?', ['1450', '1350', '1550', '1200'], '1450', 2);
  addMc_(form, 'Highest scoring session?', ['Rocket League (450)', 'Fall Guys (380)', 'Fortnite (250)', 'Minecraft (120)'], 'Rocket League (450)', 1);
  addMc_(form, 'Lowest scoring session?', ['Minecraft (120)', 'Roblox (250)', 'Fortnite (250)', 'Fall Guys (380)'], 'Minecraft (120)', 1);
  addMc_(form, 'How many more points in Rocket League (450) than Minecraft (120)?', ['330', '230', '450', '120'], '330', 2);
  addMc_(form, 'Points scored by Alex are...', ['Quantitative and discrete', 'Qualitative', 'Quantitative and continuous', 'Neither'], 'Quantitative and discrete', 1);

  form.addSectionHeaderItem().setTitle('D) Analyze the BAR GRAPH - favorite game genres');
  addImageBlob_(form, buildSurveyBarChartBlob_(), 'Bar graph: favorite game genre survey');
  addMc_(form, 'Looking at the bar graph: how many students participated in total?', ['50', '45', '40', '55'], '50', 1);
  addMc_(form, 'Looking at the bar graph: which genre was MOST popular?', ['Sandbox', 'Action', 'RPG', 'Sports'], 'Sandbox', 1);
  addMc_(form, 'Looking at the bar graph: which genre was LEAST popular?', ['Sports', 'RPG', 'Battle Royale', 'Action'], 'Sports', 1);
  addMc_(form, 'Looking at the bar graph: how many more students preferred Sandbox over RPG?', ['10', '8', '18', '26'], '10', 2);
  addMc_(form, 'Looking at the bar graph: Battle Royale OR Sports - how many students?', ['12', '7', '5', '2'], '12', 2);

  form.addSectionHeaderItem().setTitle('E) Analyze the LINE GRAPH - subscribers');
  addImageBlob_(form, buildSubscribersLineChartBlob_(), 'Line graph: subscriber count over 6 months');
  addMc_(form, 'Looking at the line graph: in which month were subscribers highest?', ['Jun', 'May', 'Jan', 'Mar'], 'Jun', 1);
  addMc_(form, 'Looking at the line graph: about how many subscribers in June?', ['410', '340', '260', '120'], '410', 1);
  addMc_(form, 'Looking at the line graph: the overall trend is...', ['Increasing', 'Decreasing', 'Constant', 'Impossible to tell'], 'Increasing', 1);
  addMc_(form, 'Looking at the line graph: subscribers in January were about...', ['120', '180', '210', '410'], '120', 1);

  form.addSectionHeaderItem().setTitle('F) Choose the best graph type');
  addMc_(form, 'Best graph to compare players across 5 games?', ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'], 'BAR GRAPH', 1);
  addMc_(form, 'Best graph to track subscribers over months?', ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'], 'LINE GRAPH', 1);
  addMc_(form, 'Best graph to show a budget split among categories?', ['PIE CHART', 'BAR GRAPH', 'LINE GRAPH'], 'PIE CHART', 1);

  form.addSectionHeaderItem().setTitle('G) Draw a bar graph and upload a photo');
  form.addSectionHeaderItem().setTitle(
    'Data to graph: Oliver 9h, Mia 5h, Lucas 8h, Zoe 6h. Draw a BAR GRAPH on paper (use a ruler), take a clear photo, and upload it.'
  );
  addImageBlob_(
    form,
    buildHoursBarChartBlob_(),
    'EXAMPLE only of bar graph style (different data: Ben/Clara/Daniel/Emma). Draw YOUR graph for Oliver/Mia/Lucas/Zoe.'
  );

  try {
    var upload = form.addFileUploadItem();
    upload.setTitle('Upload your bar graph photo (Oliver, Mia, Lucas, Zoe)');
    upload.setRequired(true);
    Logger.log('File upload question added (manual grading).');
  } catch (err) {
    Logger.log('File upload not available on this account: ' + err);
    addMc_(form, 'After drawing the Oliver/Mia/Lucas/Zoe bar graph on paper, who should have the tallest bar?', ['Oliver', 'Mia', 'Lucas', 'Zoe'], 'Oliver', 1);
  }

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
}

function addMc_(form, title, options, correct, points) {
  var item = form.addMultipleChoiceItem();
  item.setTitle(title);
  item.setRequired(true);
  item.setPoints(points || 1);
  // Shuffle options so the correct answer is not always first.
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

function buildSurveyBarChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Genre')
    .addColumn(Charts.ColumnType.NUMBER, 'Students')
    .addRow(['Sandbox', 18])
    .addRow(['Action', 12])
    .addRow(['RPG', 8])
    .addRow(['Battle Royale', 7])
    .addRow(['Sports', 5])
    .build();
  var chart = Charts.newBarChart()
    .setDataTable(data)
    .setTitle('Favorite game genre survey (50 students)')
    .setXAxisTitle('Number of students')
    .setYAxisTitle('Genre')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .build();
  return chart.getAs('image/png').setName('survey_bar_chart.png');
}

function buildSubscribersLineChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Month')
    .addColumn(Charts.ColumnType.NUMBER, 'Subscribers')
    .addRow(['Jan', 120])
    .addRow(['Feb', 180])
    .addRow(['Mar', 210])
    .addRow(['Apr', 260])
    .addRow(['May', 340])
    .addRow(['Jun', 410])
    .build();
  var chart = Charts.newLineChart()
    .setDataTable(data)
    .setTitle("Streamer subscriber count over 6 months")
    .setXAxisTitle('Month')
    .setYAxisTitle('Subscribers')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .setPointStyle(Charts.PointStyle.MEDIUM)
    .build();
  return chart.getAs('image/png').setName('subscribers_line_chart.png');
}

function buildHoursBarChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Friend')
    .addColumn(Charts.ColumnType.NUMBER, 'Hours')
    .addRow(['Ben', 8])
    .addRow(['Clara', 6])
    .addRow(['Daniel', 7])
    .addRow(['Emma', 4])
    .build();
  var chart = Charts.newColumnChart()
    .setDataTable(data)
    .setTitle('EXAMPLE: weekend gaming hours (different data)')
    .setXAxisTitle('Friend')
    .setYAxisTitle('Hours')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 400)
    .build();
  return chart.getAs('image/png').setName('hours_bar_chart.png');
}
