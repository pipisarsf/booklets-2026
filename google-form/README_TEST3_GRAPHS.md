# TEST 3 with graphs

Google Forms can:
1. **Show charts** as images for students to analyze (bar + line) - YES
2. **Let students draw** inside the Form - NO
3. **Upload a photo** of a hand-drawn bar/line graph - YES (usually on school Google Workspace)

## Create the Form

1. Keep these PNGs in your Drive (already there):
   - `TEST3_survey_bar_chart.png`
   - `TEST3_subscribers_line_chart.png`
   - `TEST3_hours_bar_chart.png`
2. Paste `create_test3_quiz_with_graphs.gs` into Apps Script
3. Run **`createTest3QuizWithGraphs`**
4. Authorize Forms + Drive access

## Notes

- Analysis questions are auto-graded multiple choice.
- The drawn graph upload is reviewed manually by the teacher.
- If file upload is blocked on the account, the script adds a fallback MC question instead.
