# Google Form quizzes (1st year)

## TEST 1 — Diagnostic Unit
- Script: `create_diagnostic_quiz.gs`
- Function to run: **`createDiagnosticQuiz`**
- All multiple choice

## TEST 2 — Prime / Factors / GCF / LCM
- **Recommended:** `create_test2_quiz_mc.gs` → run **`createTest2QuizMC`**
  - All multiple choice + Course dropdown (`1st A` / `1st B`)
  - No Forms API needed
- Older mixed version: `create_test2_quiz.gs` / `fix_test2_keys_only.gs` (needs Forms API)
- Notes: `README_TEST2_MC.md`

## How to create any Form

1. Open [script.google.com](https://script.google.com) → **New project**
2. Paste the `.gs` file into `Code.gs`
3. Save → select the function → **Run**
4. Authorize → copy **EDIT** / **RESPOND** links from the Execution log

## TEST 3 — Statistics
- **Recommended:** `create_test3_quiz_mc.gs` → run **`createTest3QuizMC`**
  - All multiple choice + Course dropdown (`1st A` / `1st B`)
  - No Forms API needed
- With charts to analyze + photo upload of a drawn bar graph: `create_test3_quiz_with_graphs.gs` → **`createTest3QuizWithGraphs`**
- Notes: `README_TEST3_MC.md`, `README_TEST3_GRAPHS.md`

## TEST 4 — Exponents and PEMDAS
- **Recommended:** `create_test4_quiz_mc.gs` → run **`createTest4QuizMC`**
  - All multiple choice + Course dropdown (`1st A` / `1st B`)
  - Varied numbers/contexts (English level B)
- Notes: `README_TEST4_MC.md`
