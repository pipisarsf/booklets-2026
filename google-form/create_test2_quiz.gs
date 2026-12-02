/**
 * TEST 2 – Prime numbers / Factors / GCF / LCM (1st year)
 * Mixed quiz: multiple choice + short answers (final result).
 *
 * How to use (same as Test 1):
 * 1. https://script.google.com → New project
 * 2. Paste this entire file into Code.gs
 * 3. Save → Run createTest2Quiz
 * 4. Authorize → check Execution log for EDIT / RESPOND links
 *
 * Short-answer auto-grade:
 * - Numeric answers (GCF/LCM/word problems) are set via Forms API when possible.
 * - Factor lists / factorizations may need a quick Answer key check in the Form UI
 *   (Google matches short answers exactly; several formats are registered).
 */
function createTest2Quiz() {
  const title = 'TEST 2 – Prime Numbers, Factors, GCF & LCM (1st year)';
  const description =
    'Review / coloquio quiz based on Test 2 (regular + accommodations + make-up).\n' +
    'Topics: prime & composite, multiples & factors, divisibility, prime factorization, GCF, LCM.\n' +
    'Some questions are multiple choice; others ask for the FINAL RESULT only.';

  const form = FormApp.create(title);
  form.setDescription(description);
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thanks! Your teacher will share marks according to quiz settings.');

  form.addTextItem().setTitle('Full name').setRequired(true);
  form.addTextItem().setTitle('Class (A / B / C accommodations)').setRequired(false);

  const questions = QUESTIONS_;
  const textGradingJobs = []; // { itemId, answers, points, title }

  questions.forEach(function (q, index) {
    const n = index + 1;
    if (q.type === 'mc') {
      const item = form.addMultipleChoiceItem();
      item.setTitle(n + '. ' + q.title);
      item.setRequired(true);
      item.setPoints(q.points || 1);
      const choices = q.options.map(function (opt) {
        return item.createChoice(opt, q.correct.indexOf(opt) !== -1);
      });
      item.setChoices(choices);
    } else {
      const item = form.addTextItem();
      item.setTitle(n + '. ' + q.title);
      if (q.help) item.setHelpText(q.help);
      item.setRequired(true);
      item.setPoints(q.points || 1);
      textGradingJobs.push({
        itemId: item.getId(),
        answers: q.answers,
        points: q.points || 1,
        title: q.title
      });
    }
  });

  // Try to attach short-answer keys via Forms API (best-effort).
  try {
    applyTextAnswerKeys_(form.getId(), textGradingJobs);
    Logger.log('Short-answer keys applied via Forms API.');
  } catch (err) {
    Logger.log('Could not auto-set short-answer keys: ' + err);
    Logger.log('Open the Form → each short question → Answer key, and paste from ANSWER KEY below.');
  }

  Logger.log('EDIT: ' + form.getEditUrl());
  Logger.log('RESPOND: ' + form.getPublishedUrl());
  Logger.log('----- ANSWER KEY (short answers) -----');
  textGradingJobs.forEach(function (job, i) {
    Logger.log((i + 1) + ') ' + job.title + ' → ' + job.answers.join(' | '));
  });

  return {
    editUrl: form.getEditUrl(),
    publishedUrl: form.getPublishedUrl(),
    formId: form.getId()
  };
}

/** Best-effort: set grading.correctAnswers on text questions. */
function applyTextAnswerKeys_(formId, jobs) {
  if (!jobs.length) return;

  const token = ScriptApp.getOAuthToken();
  const getUrl = 'https://forms.googleapis.com/v1/forms/' + formId;
  const getRes = UrlFetchApp.fetch(getUrl, {
    headers: { Authorization: 'Bearer ' + token },
    muteHttpExceptions: true
  });
  if (getRes.getResponseCode() >= 300) {
    throw new Error('GET form failed: ' + getRes.getResponseCode() + ' ' + getRes.getContentText());
  }
  const formJson = JSON.parse(getRes.getContentText());
  const items = formJson.items || [];

  // Index by API itemId and by title (FormApp IDs sometimes differ).
  const byId = {};
  const byTitle = {};
  items.forEach(function (it, idx) {
    byId[it.itemId] = { item: it, index: idx };
    if (it.title) byTitle[it.title] = { item: it, index: idx };
  });

  const requests = [];
  jobs.forEach(function (job, jobIndex) {
    var found = byId[job.itemId];
    if (!found) {
      // jobIndex is among text jobs only — match by title text.
      found = null;
      items.forEach(function (it, idx) {
        if (it.title && it.title.indexOf(job.title) !== -1 && it.questionItem && it.questionItem.question && it.questionItem.question.textQuestion) {
          found = { item: it, index: idx };
        }
      });
    }
    if (!found) {
      Logger.log('Item not found in API for: ' + job.title);
      return;
    }
    const item = found.item;
    if (!item.questionItem || !item.questionItem.question) return;

    item.questionItem.question.required = true;
    item.questionItem.question.grading = {
      pointValue: job.points,
      correctAnswers: {
        answers: job.answers.map(function (v) { return { value: String(v) }; })
      }
    };

    requests.push({
      updateItem: {
        item: item,
        location: { index: found.index },
        updateMask: 'questionItem.question.grading,questionItem.question.required'
      }
    });
  });

  if (!requests.length) return;

  const batchUrl = 'https://forms.googleapis.com/v1/forms/' + formId + ':batchUpdate';
  const batchRes = UrlFetchApp.fetch(batchUrl, {
    method: 'post',
    contentType: 'application/json',
    headers: { Authorization: 'Bearer ' + token },
    payload: JSON.stringify({ requests: requests }),
    muteHttpExceptions: true
  });
  if (batchRes.getResponseCode() >= 300) {
    throw new Error('batchUpdate failed: ' + batchRes.getResponseCode() + ' ' + batchRes.getContentText());
  }
}

const QUESTIONS_ = [
  {
    "type": "mc",
    "title": "Is 19 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": [
      "PRIME"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 28 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": [
      "COMPOSITE"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 31 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": [
      "PRIME"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 51 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": [
      "COMPOSITE"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 97 prime or composite?",
    "options": [
      "PRIME",
      "COMPOSITE"
    ],
    "correct": [
      "PRIME"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Complete: 54 is ________ of 6 and 9.",
    "options": [
      "a multiple",
      "a factor",
      "divisible"
    ],
    "correct": [
      "a multiple"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Complete: 8 is ________ of 64.",
    "options": [
      "a multiple",
      "a factor",
      "divisible"
    ],
    "correct": [
      "a factor"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Complete: 63 is ________ by 7.",
    "options": [
      "a multiple",
      "a factor",
      "divisible"
    ],
    "correct": [
      "divisible"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "A prime number is a natural number greater than 1 that has...",
    "options": [
      "Exactly two factors: 1 and itself",
      "More than two factors",
      "Only even factors",
      "No factors"
    ],
    "correct": [
      "Exactly two factors: 1 and itself"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 7,128 divisible by 2?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": [
      "YES"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 7,128 divisible by 5?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": [
      "NO"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 8,415 divisible by 3?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": [
      "YES"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 8,415 divisible by 2?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": [
      "NO"
    ],
    "points": 1
  },
  {
    "type": "mc",
    "title": "Is 8,415 divisible by 5?",
    "options": [
      "YES",
      "NO"
    ],
    "correct": [
      "YES"
    ],
    "points": 1
  },
  {
    "type": "text",
    "title": "List ALL factors of 20. (Example format: 1, 2, 4, 5, 10, 20)",
    "help": "Use commas. Order does not matter for you; write them ascending if you can.",
    "answers": [
      "1, 2, 4, 5, 10, 20",
      "1,2,4,5,10,20",
      "1 2 4 5 10 20"
    ],
    "points": 1
  },
  {
    "type": "text",
    "title": "List ALL factors of 36. (Example: 1, 2, 3, 4, 6, 9, 12, 18, 36)",
    "help": "Use commas between numbers.",
    "answers": [
      "1, 2, 3, 4, 6, 9, 12, 18, 36",
      "1,2,3,4,6,9,12,18,36"
    ],
    "points": 1
  },
  {
    "type": "text",
    "title": "Write the first FIVE multiples of 7.",
    "help": "Example format: 7, 14, 21, 28, 35",
    "answers": [
      "7, 14, 21, 28, 35",
      "7,14,21,28,35"
    ],
    "points": 1
  },
  {
    "type": "text",
    "title": "Write the first FIVE multiples of 8.",
    "help": "Example format: 8, 16, 24, 32, 40",
    "answers": [
      "8, 16, 24, 32, 40",
      "8,16,24,32,40"
    ],
    "points": 1
  },
  {
    "type": "text",
    "title": "Prime factorization of 40. Write only the final result.",
    "help": "Preferred: 2^3 x 5   Also accepted: 2 x 2 x 2 x 5",
    "answers": [
      "2^3 x 5",
      "2^3 × 5",
      "2 x 2 x 2 x 5",
      "2×2×2×5",
      "2*2*2*5",
      "2^3*5"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Prime factorization of 54. Write only the final result.",
    "help": "Preferred: 2 x 3^3",
    "answers": [
      "2 x 3^3",
      "2 × 3^3",
      "2*3^3",
      "2 x 3 x 3 x 3",
      "2×3×3×3"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Find the GCF of 20 and 30. Write only the number.",
    "help": "Final answer only.",
    "answers": [
      "10"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Find the GCF of 18 and 24. Write only the number.",
    "help": "Final answer only.",
    "answers": [
      "6"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Find the LCM of 18 and 24. Write only the number.",
    "help": "Final answer only.",
    "answers": [
      "72"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Find the LCM of 16 and 32. Write only the number.",
    "help": "Final answer only.",
    "answers": [
      "32"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Two trains leave every 15 and 20 minutes. They leave together at 9:00 a.m. After how many minutes will they leave together again? Write only the number of minutes.",
    "help": "Final number only (minutes).",
    "answers": [
      "60",
      "60 minutes",
      "60 min"
    ],
    "points": 2
  },
  {
    "type": "text",
    "title": "Maria has 24 stickers and Tom has 36. Greatest identical group size with none left over? Write only the number.",
    "help": "This is a GCF problem. Final number only.",
    "answers": [
      "12"
    ],
    "points": 2
  }
];
