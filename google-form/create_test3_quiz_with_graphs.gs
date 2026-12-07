// TEST 3 - Statistics with graphs (vertical column charts + new school theme)
// Charts are generated inside Apps Script (no Drive image IDs).
// 1. script.google.com -> New project
// 2. Delete ALL of Codigo.gs and paste THIS whole file
// 3. Run createTest3QuizWithGraphs -> Authorize
// 4. Copy EDIT / RESPOND from the log
// Tip: paste from .gs / GitHub raw, NOT from a Google Doc

function createTest3QuizWithGraphs() {
  var form = FormApp.create('TEST 3 - Statistics with graphs (1st year)');
  form.setDescription(
    'Statistics review with a SCHOOL theme (not the same as the paper gaming examples).\n' +
    'Classify data, read tables and VERTICAL bar/column charts and line graphs.\n' +
    'One task asks you to upload a photo of a bar graph you drew.'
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
  addMc_(form, 'Favorite school subject (Math, Science, Art) is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUALITATIVE', 1);
  addMc_(form, 'Number of books borrowed from the library is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUANTITATIVE', 1);
  addMc_(form, 'Type of lunch chosen in the cafeteria is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUALITATIVE', 1);
  addMc_(form, 'Time spent on homework in minutes is...', ['QUALITATIVE', 'QUANTITATIVE'], 'QUANTITATIVE', 1);

  form.addSectionHeaderItem().setTitle('B) Discrete or Continuous');
  addMc_(form, 'Number of students in a classroom is...', ['DISCRETE', 'CONTINUOUS'], 'DISCRETE', 1);
  addMc_(form, 'Temperature in the science lab in degrees C is...', ['DISCRETE', 'CONTINUOUS'], 'CONTINUOUS', 1);
  addMc_(form, 'Exact time to run 100 meters in seconds is...', ['DISCRETE', 'CONTINUOUS'], 'CONTINUOUS', 1);
  addMc_(form, 'Number of goals scored in a school match is...', ['DISCRETE', 'CONTINUOUS'], 'DISCRETE', 1);

  form.addSectionHeaderItem().setTitle('C) Science Fair points - read the TABLE and the GRAPH');
  form.addSectionHeaderItem().setTitle(
    'Luna recorded her Science Fair points in a table. Look at the table and the vertical bar graph below. Then answer.'
  );
  addImageBlob_(form, buildScienceFairTableBlob_(), 'TABLE: Luna Science Fair points');
  addImageBlob_(form, buildScienceFairColumnChartBlob_(), 'GRAPH of the same table (vertical bars)');
  addMc_(form, 'Looking at the table/graph: total points in all five projects?', ['1250', '1200', '1300', '1150'], '1250', 2);
  addMc_(form, 'Looking at the table/graph: highest scoring project?', ['Robots (320)', 'Recycling (290)', 'Weather (250)', 'Plants (180)'], 'Robots (320)', 1);
  addMc_(form, 'Looking at the table/graph: lowest scoring project?', ['Plants (180)', 'Space (210)', 'Weather (250)', 'Recycling (290)'], 'Plants (180)', 1);
  addMc_(form, 'Looking at the table/graph: how many more points in Robots than Plants?', ['140', '120', '160', '100'], '140', 2);
  addMc_(form, 'Science Fair points are...', ['Quantitative and discrete', 'Qualitative', 'Quantitative and continuous', 'Neither'], 'Quantitative and discrete', 1);

  form.addSectionHeaderItem().setTitle('D) Analyze the VERTICAL bar graph - cafeteria survey');
  addImageBlob_(form, buildCafeteriaColumnChartBlob_(), 'Vertical bar graph: favorite cafeteria lunch');
  addMc_(form, 'Looking at the bar graph: how many students participated in total?', ['48', '50', '45', '40'], '48', 1);
  addMc_(form, 'Looking at the bar graph: which lunch was MOST popular?', ['Pizza', 'Pasta', 'Salad', 'Soup'], 'Pizza', 1);
  addMc_(form, 'Looking at the bar graph: which lunch was LEAST popular?', ['Soup', 'Sandwich', 'Salad', 'Pasta'], 'Soup', 1);
  addMc_(form, 'Looking at the bar graph: how many more students preferred Pizza over Salad?', ['5', '3', '8', '14'], '5', 2);
  addMc_(form, 'Looking at the bar graph: Pasta OR Sandwich - how many students?', ['19', '11', '8', '14'], '19', 2);

  form.addSectionHeaderItem().setTitle('E) Analyze the LINE GRAPH - library books borrowed');
  addImageBlob_(form, buildLibraryLineChartBlob_(), 'Line graph: books borrowed from the school library');
  addMc_(form, 'Looking at the line graph: in which month were the most books borrowed?', ['Sep', 'Aug', 'May', 'Jun'], 'Sep', 1);
  addMc_(form, 'Looking at the line graph: about how many books in September?', ['95', '80', '70', '40'], '95', 1);
  addMc_(form, 'Looking at the line graph: the overall trend from Apr to Sep is...', ['Increasing', 'Decreasing', 'Constant', 'Impossible to tell'], 'Increasing', 1);
  addMc_(form, 'Looking at the line graph: books borrowed in April were about...', ['40', '55', '70', '95'], '40', 1);

  form.addSectionHeaderItem().setTitle('F) Choose the best graph type');
  addMc_(form, 'Best graph to compare votes for 5 cafeteria meals?', ['BAR GRAPH', 'LINE GRAPH', 'PIE CHART'], 'BAR GRAPH', 1);
  addMc_(form, 'Best graph to track library books borrowed over months?', ['LINE GRAPH', 'BAR GRAPH', 'PIE CHART'], 'LINE GRAPH', 1);
  addMc_(form, 'Best graph to show how a class budget is split among books, sports, and art?', ['PIE CHART', 'BAR GRAPH', 'LINE GRAPH'], 'PIE CHART', 1);

  form.addSectionHeaderItem().setTitle('G) Draw a vertical bar graph and upload a photo');
  form.addSectionHeaderItem().setTitle(
    'Data to graph: minutes of reading last week - Sofia 12, Mateo 7, Lara 10, Nico 5. Draw a VERTICAL BAR GRAPH on paper (use a ruler), take a clear photo, and upload it.'
  );
  addImageBlob_(
    form,
    buildExampleColumnChartBlob_(),
    'EXAMPLE only of vertical bar style (different data: club members). Draw YOUR graph for Sofia/Mateo/Lara/Nico.'
  );

  try {
    var upload = form.addFileUploadItem();
    upload.setTitle('Upload your vertical bar graph photo (Sofia, Mateo, Lara, Nico)');
    upload.setRequired(true);
    Logger.log('File upload question added (manual grading).');
  } catch (err) {
    Logger.log('File upload not available on this account: ' + err);
    addMc_(form, 'After drawing the Sofia/Mateo/Lara/Nico bar graph on paper, who should have the tallest bar?', ['Sofia', 'Mateo', 'Lara', 'Nico'], 'Sofia', 1);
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

function scienceFairDataTable_() {
  return Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Project')
    .addColumn(Charts.ColumnType.NUMBER, 'Points')
    .addRow(['Plants', 180])
    .addRow(['Robots', 320])
    .addRow(['Weather', 250])
    .addRow(['Space', 210])
    .addRow(['Recycling', 290])
    .build();
}

function buildScienceFairTableBlob_() {
  var chart = Charts.newTableChart()
    .setDataTable(scienceFairDataTable_())
    .setDimensions(520, 220)
    .build();
  return chart.getAs('image/png').setName('science_fair_table.png');
}

function buildScienceFairColumnChartBlob_() {
  var chart = Charts.newColumnChart()
    .setDataTable(scienceFairDataTable_())
    .setTitle("Luna's Science Fair points")
    .setXAxisTitle('Project')
    .setYAxisTitle('Points')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .build();
  return chart.getAs('image/png').setName('science_fair_column_chart.png');
}

// Vertical bars = ColumnChart (BarChart in Apps Script is horizontal)
function buildCafeteriaColumnChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Lunch')
    .addColumn(Charts.ColumnType.NUMBER, 'Students')
    .addRow(['Pizza', 14])
    .addRow(['Pasta', 11])
    .addRow(['Salad', 9])
    .addRow(['Sandwich', 8])
    .addRow(['Soup', 6])
    .build();
  var chart = Charts.newColumnChart()
    .setDataTable(data)
    .setTitle('Favorite cafeteria lunch (48 students)')
    .setXAxisTitle('Lunch choice')
    .setYAxisTitle('Number of students')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .build();
  return chart.getAs('image/png').setName('cafeteria_column_chart.png');
}

function buildLibraryLineChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Month')
    .addColumn(Charts.ColumnType.NUMBER, 'Books')
    .addRow(['Apr', 40])
    .addRow(['May', 55])
    .addRow(['Jun', 60])
    .addRow(['Jul', 70])
    .addRow(['Aug', 80])
    .addRow(['Sep', 95])
    .build();
  var chart = Charts.newLineChart()
    .setDataTable(data)
    .setTitle('Books borrowed from the school library')
    .setXAxisTitle('Month')
    .setYAxisTitle('Books borrowed')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 420)
    .setPointStyle(Charts.PointStyle.MEDIUM)
    .build();
  return chart.getAs('image/png').setName('library_line_chart.png');
}

function buildExampleColumnChartBlob_() {
  var data = Charts.newDataTable()
    .addColumn(Charts.ColumnType.STRING, 'Club')
    .addColumn(Charts.ColumnType.NUMBER, 'Members')
    .addRow(['Art', 9])
    .addRow(['Chess', 6])
    .addRow(['Music', 11])
    .addRow(['Drama', 7])
    .build();
  var chart = Charts.newColumnChart()
    .setDataTable(data)
    .setTitle('EXAMPLE only: school club members (different data)')
    .setXAxisTitle('Club')
    .setYAxisTitle('Members')
    .setLegendPosition(Charts.Position.NONE)
    .setDimensions(700, 400)
    .build();
  return chart.getAs('image/png').setName('example_column_chart.png');
}
