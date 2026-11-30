/**
 * TEST 1 – Diagnostic Unit (1st year) – Google Form Quiz
 * How to use:
 * 1. Go to https://script.google.com
 * 2. New project → paste this entire file into Code.gs
 * 3. Save → Run createDiagnosticQuiz
 * 4. Authorize when prompted
 * 5. Check Execution log for the Form edit + response links
 */
function createDiagnosticQuiz() {
  const title = 'TEST 1 – Diagnostic Unit (1st year)';
  const description =
    'Diagnostic review quiz (coloquio / make-up prep).\n' +
    'Topics: natural numbers, cardinal/ordinal, even/odd, number names, remainders, division.';

  const form = FormApp.create(title);
  form.setDescription(description);
  form.setIsQuiz(true);
  form.setShuffleQuestions(false);
  form.setProgressBar(true);
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Thanks! Check your score if the teacher enabled it.');

  // Optional name field (not graded)
  form.addTextItem().setTitle('Full name').setRequired(true);
  form.addTextItem().setTitle('Class (A / B)').setRequired(false);

  const questions = [
  { title: "Natural numbers are useful for counting objects.", options: ["True", "False"], correct: ["True"] },
  { title: "Numbers like -3 and -10 belong to the natural numbers.", options: ["True", "False"], correct: ["False"] },
  { title: "Numbers with decimal points are natural numbers.", options: ["True", "False"], correct: ["False"] },
  { title: "Fractions can describe equal parts of a whole.", options: ["True", "False"], correct: ["True"] },
  { title: "Ordinal numbers indicate quantity.", options: ["True", "False"], correct: ["False"] },
  { title: "Cardinal numbers express how many objects there are.", options: ["True", "False"], correct: ["True"] },
  { title: "What do ordinal numbers show?", options: ["How many objects", "Position or order", "Equal parts of a whole", "Even or odd"], correct: ["Position or order"] },
  { title: "Numbers used to count objects are called...", options: ["Ordinal numbers", "Cardinal numbers", "Negative numbers", "Decimal numbers"], correct: ["Cardinal numbers"] },
  { title: "Numbers divisible by 2 are called...", options: ["Odd numbers", "Even numbers", "Ordinal numbers", "Fractions"], correct: ["Even numbers"] },
  { title: "Numbers NOT divisible by 2 are called...", options: ["Even numbers", "Odd numbers", "Natural numbers", "Cardinal numbers"], correct: ["Odd numbers"] },
  { title: "Which list shows the first 5 even natural numbers (starting at 2)?", options: ["1, 3, 5, 7, 9", "2, 4, 6, 8, 10", "0, 1, 2, 3, 4", "2, 3, 4, 5, 6"], correct: ["2, 4, 6, 8, 10"] },
  { title: "Which list shows the first 5 odd natural numbers?", options: ["1, 3, 5, 7, 9", "2, 4, 6, 8, 10", "0, 2, 4, 6, 8", "3, 5, 7, 9, 11"], correct: ["1, 3, 5, 7, 9"] },
  { title: "How do you write 5,245 in words?", options: ["Five thousand two hundred forty-five", "Five hundred two forty-five", "Fifty-two hundred forty-five", "Five thousand two forty-five"], correct: ["Five thousand two hundred forty-five"] },
  { title: "How do you write 1,541 in words?", options: ["One thousand five hundred forty-one", "One thousand fifty-four one", "Fifteen hundred forty-one", "One five four one"], correct: ["One thousand five hundred forty-one"] },
  { title: "How do you write 6,318 in words?", options: ["Six thousand three hundred eighteen", "Six hundred three eighteen", "Sixty-three hundred eighteen", "Six thousand thirty-eighteen"], correct: ["Six thousand three hundred eighteen"] },
  { title: "If the divisor is 5, what are ALL possible remainders?", options: ["0, 1, 2, 3, 4", "1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "5 only"], correct: ["0, 1, 2, 3, 4"] },
  { title: "If the divisor is 7, what are ALL possible remainders?", options: ["0, 1, 2, 3, 4, 5, 6", "1 to 7", "0 to 7", "7 only"], correct: ["0, 1, 2, 3, 4, 5, 6"] },
  { title: "A student says: when dividing by 7, the remainder can be 7. Possible?", options: ["Yes", "No"], correct: ["No"] },
  { title: "When dividing by 8, can the remainder be 7?", options: ["Yes", "No"], correct: ["Yes"] },
  { title: "When dividing by 5, can the remainder be 5?", options: ["Yes", "No"], correct: ["No"] },
  { title: "Division equation: Dividend = Divisor x Quotient + ?", options: ["Remainder", "Sum", "Product", "Difference"], correct: ["Remainder"] },
  { title: "Divisor = 5 and remainder = 3. Which division is possible?", options: ["23 = 5 x 4 + 3", "23 = 5 x 3 + 3", "15 = 5 x 3 + 0", "20 = 5 x 4 + 1"], correct: ["23 = 5 x 4 + 3"] },
  { title: "Divisor = 6 and remainder = 4. Which division is possible?", options: ["16 = 6 x 2 + 4", "16 = 6 x 3 + 4", "24 = 6 x 4 + 0", "10 = 6 x 1 + 5"], correct: ["16 = 6 x 2 + 4"] },
  { title: "Complete: 27 ÷ 5. Quotient and remainder?", options: ["Q=5, R=2", "Q=4, R=7", "Q=6, R=0", "Q=5, R=3"], correct: ["Q=5, R=2"] },
  { title: "Complete: 34 ÷ 7. Quotient and remainder?", options: ["Q=4, R=6", "Q=5, R=0", "Q=3, R=13", "Q=4, R=2"], correct: ["Q=4, R=6"] },
  { title: "The set of natural numbers is...", options: ["Finite (ends)", "Infinite (goes forever)", "Only even numbers", "Only odd numbers"], correct: ["Infinite (goes forever)"] }
  ];

  questions.forEach(function (q, index) {
    const item = form.addMultipleChoiceItem();
    item.setTitle((index + 1) + '. ' + q.title);
    item.setRequired(true);
    item.setPoints(1);

    const choices = q.options.map(function (opt) {
      const isCorrect = q.correct.indexOf(opt) !== -1;
      return item.createChoice(opt, isCorrect);
    });
    item.setChoices(choices);
  });

  const editUrl = form.getEditUrl();
  const publishedUrl = form.getPublishedUrl();
  Logger.log('EDIT: ' + editUrl);
  Logger.log('RESPOND: ' + publishedUrl);
  // Also show in a simple UI if run from editor
  try {
    SpreadsheetApp.getUi(); // may fail outside Sheets
  } catch (e) {}
  return { editUrl: editUrl, publishedUrl: publishedUrl, formId: form.getId() };
}
