# Google Form — TEST 2 (Prime / Factors / GCF / LCM)

Mixed quiz: multiple choice + short answers (final result).

## If you already created the Form (403 scopes error)

Your Form is fine. Only short-answer keys were not applied.

### Fix in 1 minute

1. In the same Apps Script project → ⚙️ **Project settings**
2. Enable **Show "appsscript.json" manifest file in editor**
3. Open `appsscript.json` and paste:

```json
{
  "timeZone": "America/Argentina/Buenos_Aires",
  "dependencies": {},
  "exceptionLogging": "STACKDRIVER",
  "runtimeVersion": "V8",
  "oauthScopes": [
    "https://www.googleapis.com/auth/forms",
    "https://www.googleapis.com/auth/forms.body",
    "https://www.googleapis.com/auth/drive",
    "https://www.googleapis.com/auth/script.external_request",
    "https://www.googleapis.com/auth/script.scriptapp"
  ]
}
```

4. Replace `Code.gs` with the latest `create_test2_quiz.gs` (includes `fixTest2ShortAnswerKeys`)
5. Run **`fixTest2ShortAnswerKeys`** → Authorize again
6. Log should say: `Short-answer keys applied`

Your form ID is already set:
`1Czo0bgiBAg1EUnLhyhUX354ADr3idecEmX0AQm2QfNQ`

Edit: https://docs.google.com/forms/d/1Czo0bgiBAg1EUnLhyhUX354ADr3idecEmX0AQm2QfNQ/edit  
Respond: https://docs.google.com/forms/d/e/1FAIpQLSdZ8tcniPg7hVnpgS3ZJC-SwcJFz1gO3AI467kIdvucKAP92Q/viewform

### Manual fallback (if you prefer)

For each short-answer question in the Form editor → **Answer key** → paste the first answer:

| Question | Answer key (preferred) |
|---|---|
| Factors of 20 | `1, 2, 4, 5, 10, 20` |
| Factors of 36 | `1, 2, 3, 4, 6, 9, 12, 18, 36` |
| Multiples of 7 | `7, 14, 21, 28, 35` |
| Multiples of 8 | `8, 16, 24, 32, 40` |
| PF of 40 | `2^3 x 5` |
| PF of 54 | `2 x 3^3` |
| GCF 20 & 30 | `10` |
| GCF 18 & 24 | `6` |
| LCM 18 & 24 | `72` |
| LCM 16 & 32 | `32` |
| Trains 15 & 20 | `60` |
| Stickers 24 & 36 | `12` |

## Create a new Form later

Run **`createTest2Quiz`** after the manifest scopes are set (so keys apply automatically).
