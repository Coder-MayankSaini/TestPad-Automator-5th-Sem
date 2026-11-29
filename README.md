# Testpad System-Design Automator 5th Sem

Playwright script to complete the `Study Material Practice MCQ` section in `24CSE0318-System Design-2024-CSE-5 SEM` on Chitkara Testpad.

It uses the saved answer bank in `system-design-answers.json` (328 unique verified questions) so known questions are answered on the first click. If it hits a question that is not in the answer bank yet, it submits an initial choice, checks Testpad's feedback, clicks **Clear selection**, selects the correct answer shown by the page, re-submits, and appends the newly verified answer to `system-design-answers.json` and `system-design-answers.md`.

## Setup on a new Windows PC

Clone the repo and either double-click `run-automator.bat` or run the PowerShell script:

```powershell
.\setup-and-run.ps1
```

`setup-and-run.ps1` checks for Node.js (and installs Node.js LTS via `winget` if missing), runs `npm install`, downloads Playwright Chromium if needed, creates `.env` from `.env.example`, and starts `automator.js`.

## Adding or updating your Testpad login

Open `.env` in the project folder and put your enrollment ID and password:

```env
TESTPAD_ID=your_enrollment_id
TESTPAD_PASSWORD=your_password
```

If you change your password later, just update `.env` (`.env` is gitignored). If you leave `.env` empty, the script asks for your ID and password in the terminal before opening Chromium. You can also log in yourself inside the browser window by running:

```powershell
node automator.js --manual-login
```

## Running manually with Node

```powershell
npm install
npx playwright install chromium
node automator.js
```

Useful flags:

- `node automator.js --limit 20` — stop after 20 questions
- `node automator.js --reattempt-all` — re-run even questions already marked complete
- `node automator.js --manual-login` — wait for manual login in the browser
- `node automator.js --dry-run` — check `.env`, answer bank, and Chromium launch without logging in

## Files

- `automator.js` — main Playwright runner (launches visible Chromium, logs in, opens the course/section, answers and saves new MCQs)
- `answer-bank.js` — reads/writes `system-design-answers.json` and `system-design-answers.md`
- `system-design-answers.json` / `system-design-answers.md` — saved verified MCQ answers
- `testpad-helper.js` — DOM helpers for options, submit, clear selection, next/prev, and auth/CAPTCHA checks
- `setup-and-run.ps1` / `run-automator.bat` — Windows setup and launcher
- `install-agent-tools.ps1` — optional script to install `@playwright/mcp@latest`, `@playwright/cli@latest`, and the `playwright` skill globally
- `.env.example` — template for `.env`
