# Math Evaluations — Paper Backup

Printable A4 PDF of all digital Google Form quizzes (1st / 2nd / 3rd year), for use if Forms are unavailable.

## Files

- `Math_Evaluations_Paper_Backup.pdf` — student paper booklet (Liberation Sans / Arial-compatible 12 pt)
- `build_paper_pdf.py` — regenerates the PDF from the Apps Script quiz sources in `../google-form/`

## Regenerate

```bash
python3 paper-backup/build_paper_pdf.py
```

Requires `reportlab` and Liberation Sans fonts (`fonts-liberation`).
