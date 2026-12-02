// TEST 3 - Statistics - all multiple choice Google Form Quiz
// 1. script.google.com -> New project
// 2. Delete everything in Codigo.gs and paste THIS whole file
// 3. Save -> Run createTest3QuizMC -> Authorize
// 4. Copy EDIT / RESPOND links from the Execution log
// Tip: copy from the .gs file or GitHub raw, NOT from a Google Doc

function createTest3QuizMC() {
  var title = 'TEST 3 - Statistics (1st year)';
  var description =
    'Review quiz based on Test 3 Statistics (First A / First B / accommodations).\n' +
    'Topics: qualitative vs quantitative, discrete vs continuous, tables, graphs.\n' +
    'All questions are multiple choice. Graph/table data is written in each question.';

  var form = FormApp.create(title);
  form.setDescription(description);
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thanks! Check your score if the teacher enabled it.');

  form.addTextItem().setTitle('Full name').setRequired(true);

  var course = form.addListItem();
  course.setTitle('Course');
  course.setChoiceValues(['1st A', '1st B']);
  course.setRequired(true);

  QUESTIONS_.forEach(function (q, index) {
    var item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + q.title);
    item.setRequired(true);
    item.setPoints(q.points || 1);
    var choices = q.options.map(function (opt) {
      return item.createChoice(opt, opt === q.correct);
    });
    item.setChoices(choices);
  });

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('FORM_ID: ' + form.getId());
  Logger.log('Questions: ' + QUESTIONS_.length + ' multiple choice + Course dropdown');
}

var QUESTIONS_ = [
  {
    "title": "Game title played (e.g., Minecraft, Valorant) is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUALITATIVE",
    "points": 1
  },
  {
    "title": "Number of active players on a stream server is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUANTITATIVE",
    "points": 1
  },
  {
    "title": "Primary gaming platform (Console, PC, Mobile) is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUALITATIVE",
    "points": 1
  },
  {
    "title": "Internet connection speed in Mbps is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUANTITATIVE",
    "points": 1
  },
  {
    "title": "Name of a gaming team or clan is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUALITATIVE",
    "points": 1
  },
  {
    "title": "Total number of stream matches broadcasted is...",
    "options": [
      "QUALITATIVE",
      "QUANTITATIVE"
    ],
    "correct": "QUANTITATIVE",
    "points": 1
  },
  {
    "title": "Number of gold coins collected in a game level is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "DISCRETE",
    "points": 1
  },
  {
    "title": "Operating temperature of a graphic card in degrees C is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "CONTINUOUS",
    "points": 1
  },
  {
    "title": "Precise time to finish a level in seconds is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "CONTINUOUS",
    "points": 1
  },
  {
    "title": "Number of yellow warning strikes given by referees is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "DISCRETE",
    "points": 1
  },
  {
    "title": "Total weight of a wireless gaming mouse in grams is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "CONTINUOUS",
    "points": 1
  },
  {
    "title": "Exact storage size of a game patch in GB is...",
    "options": [
      "DISCRETE",
      "CONTINUOUS"
    ],
    "correct": "CONTINUOUS",
    "points": 1
  },
  {
    "title": "Alex scores: Fortnite 250, Minecraft 120, Fall Guys 380, Roblox 250, Rocket League 450. Total points?",
    "options": [
      "1450",
      "1350",
      "1550",
      "1200"
    ],
    "correct": "1450",
    "points": 2
  },
  {
    "title": "Alex scores: 250, 120, 380, 250, 450. Highest scoring session?",
    "options": [
      "Rocket League (450)",
      "Fall Guys (380)",
      "Fortnite (250)",
      "Minecraft (120)"
    ],
    "correct": "Rocket League (450)",
    "points": 1
  },
  {
    "title": "Alex scores: 250, 120, 380, 250, 450. Lowest scoring session?",
    "options": [
      "Minecraft (120)",
      "Roblox (250)",
      "Fortnite (250)",
      "Fall Guys (380)"
    ],
    "correct": "Minecraft (120)",
    "points": 1
  },
  {
    "title": "Alex scores: Session 5 = 450, Session 2 = 120. How many more points in Session 5 than Session 2?",
    "options": [
      "330",
      "230",
      "450",
      "120"
    ],
    "correct": "330",
    "points": 2
  },
  {
    "title": "What type of data is 'Points Scored by Alex'?",
    "options": [
      "Quantitative",
      "Qualitative"
    ],
    "correct": "Quantitative",
    "points": 1
  },
  {
    "title": "Are Alex's points discrete or continuous?",
    "options": [
      "Discrete",
      "Continuous"
    ],
    "correct": "Discrete",
    "points": 1
  },
  {
    "title": "Weekend hours: Ben 8, Clara 6, Daniel 7, Emma 4. Who played the MOST hours?",
    "options": [
      "Ben",
      "Clara",
      "Daniel",
      "Emma"
    ],
    "correct": "Ben",
    "points": 1
  },
  {
    "title": "Weekend hours: Ben 8, Clara 6, Daniel 7, Emma 4. Who played the LEAST hours?",
    "options": [
      "Emma",
      "Clara",
      "Daniel",
      "Ben"
    ],
    "correct": "Emma",
    "points": 1
  },
  {
    "title": "Weekend hours: Ben 8, Clara 6, Daniel 7, Emma 4. Total hours for all four friends?",
    "options": [
      "25",
      "24",
      "26",
      "20"
    ],
    "correct": "25",
    "points": 1
  },
  {
    "title": "Survey results: Sandbox 18, Action 12, RPG 8, Battle Royale 7, Sports 5. How many students in total?",
    "options": [
      "50",
      "45",
      "40",
      "55"
    ],
    "correct": "50",
    "points": 1
  },
  {
    "title": "Survey: Sandbox 18, Action 12, RPG 8, Battle Royale 7, Sports 5. Most popular genre?",
    "options": [
      "Sandbox",
      "Action",
      "RPG",
      "Sports"
    ],
    "correct": "Sandbox",
    "points": 1
  },
  {
    "title": "Survey: Sandbox 18, Action 12, RPG 8, Battle Royale 7, Sports 5. Least popular genre?",
    "options": [
      "Sports",
      "RPG",
      "Battle Royale",
      "Action"
    ],
    "correct": "Sports",
    "points": 1
  },
  {
    "title": "Survey: Sandbox 18, RPG 8. How many more students preferred Sandbox over RPG?",
    "options": [
      "10",
      "8",
      "18",
      "26"
    ],
    "correct": "10",
    "points": 2
  },
  {
    "title": "Survey: Battle Royale 7, Sports 5. Students who voted Battle Royale OR Sports?",
    "options": [
      "12",
      "7",
      "5",
      "2"
    ],
    "correct": "12",
    "points": 2
  },
  {
    "title": "Best graph to compare registered players across 5 different games?",
    "options": [
      "BAR GRAPH",
      "LINE GRAPH",
      "PIE CHART"
    ],
    "correct": "BAR GRAPH",
    "points": 1
  },
  {
    "title": "Best graph to track a streamer's subscribers over six months?",
    "options": [
      "LINE GRAPH",
      "BAR GRAPH",
      "PIE CHART"
    ],
    "correct": "LINE GRAPH",
    "points": 1
  },
  {
    "title": "Best graph to show how a gaming budget is divided among games, snacks, and accessories?",
    "options": [
      "PIE CHART",
      "BAR GRAPH",
      "LINE GRAPH"
    ],
    "correct": "PIE CHART",
    "points": 1
  }
];
