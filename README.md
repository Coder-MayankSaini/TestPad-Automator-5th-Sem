# TestPad Automator 5th Sem

Playwright scripts for completing two 5th-semester courses on Chitkara Testpad in a visible Chromium window:

1. **System Design MCQs (`24CSE0318-System Design-2024-CSE-5 SEM`)** via `automator.js`
   - Uses `system-design-answers.json` (328 unique verified questions) so known MCQs are answered on the first click.
   - For any unseen question, submits an initial option, reads Testpad's feedback, clicks **Clear selection**, selects the correct option, re-submits, and saves it to `system-design-answers.json` and `system-design-answers.md`.

2. **Algorithm Design Assignments (`24CSE0317- Algorithm Design & Implementation-2024-CSE-5 SEM`)** via `algo-automator.js`
   - Opens **Learning Content -> Assignments** and iterates Assignments 1 to 5 (or a selected `--assignment`).
   - Skips already-completed questions (unless `--reattempt-all` is passed), selects Java first (with C++ fallback), fills the saved solution from `algo-solutions/assignment-{1..5}/` matched by `questionId`, clicks `#executeProgram` once connected, checks `#nav-attempts` and sidebar completion, and moves to the next question.

## Setup on a new Windows PC

Clone the repo and double-click `run-automator.bat` or run the PowerShell launcher:

```powershell
.\setup-and-run.ps1
```

`setup-and-run.ps1` checks for Node.js (and installs Node.js LTS via `winget` if missing), runs `npm install`, ensures Playwright Chromium is installed, creates `.env` from `.env.example`, and asks you to pick:

1. **Subject:**
   ```text
   [1] System Design MCQs (24CSE0318)
   [2] Algorithm Design Assignments (24CSE0317)
   ```
2. **Speed mode:**
   ```text
   [1] Normal mode (1 Chrome window, sequential)
   [2] Fast mode (4 parallel Chrome windows)
   ```
   - In **Algorithm Design Fast mode**, it logs in once and launches 4 Chrome windows in parallel:
     - Window 1: Assignment 1 (54 questions)
     - Window 2: Assignment 3 (55 questions)
     - Window 3: Assignment 5 (40 questions)
     - Window 4: Assignments 2 & 4 (6 + 7 questions)
   - In **System Design Fast mode**, it splits remaining MCQs across up to 4 Chrome windows.

To skip the interactive prompts from CLI:

```powershell
.\setup-and-run.ps1 -Mode system -Speed normal
.\setup-and-run.ps1 -Mode algo -Speed fast
.\setup-and-run.ps1 -Mode algo --fast --assignment 3 --limit 10
.\run-automator.bat --mode algo --fast --dry-run
```

Pass `-InstallAgentTools` to `setup-and-run.ps1` if you also want to install `@playwright/mcp@latest`, `@playwright/cli@latest`, and the global `playwright` skill.

## Credentials (`.env`)

Open `.env` (gitignored) and add your Testpad credentials:

```env
TESTPAD_ID=your_enrollment_id
TESTPAD_PASSWORD=your_password
```

If `.env` leaves `TESTPAD_ID` or `TESTPAD_PASSWORD` blank, the automators prompt you in the terminal before launching Chromium (the password prompt is masked). You can also log in manually inside the visible browser using `--manual-login`.

## Running with Node directly

```powershell
npm install
npx playwright install chromium
node automator.js
node algo-automator.js
```

### System Design flags (`automator.js`)

- `--fast` — run in fast mode across up to 4 parallel Chrome windows
- `--limit <N>` — stop after `N` questions
- `--reattempt-all` — re-run even questions already marked complete
- `--manual-login` — wait for manual login in the browser
- `--dry-run` — verify `.env`, answer bank, and Chromium launch without logging in
- `--help` — show CLI usage

### Algorithm Design flags (`algo-automator.js`)

- `--fast` — run in fast mode across 4 parallel Chrome windows (`A1`, `A3`, `A5`, `A2+A4`)
- `--assignment <1-5>` — run only assignment `N` (or comma-separated list, e.g. `--assignment 1,3`; defaults to `1..5`)
- `--limit <N>` — stop after `N` questions
- `--reattempt-all` — re-submit even questions already marked complete
- `--manual-login` — wait for manual login in the browser
- `--dry-run` — verify `.env`, `algo-solutions/`, and Chromium launch without logging in
- `--help` — show CLI usage

## Files

- `automator.js` — System Design MCQ Playwright runner
- `answer-bank.js` / `system-design-answers.json` / `system-design-answers.md` — verified MCQ answer bank
- `testpad-helper.js` — shared auth/CAPTCHA guard and MCQ DOM helpers
- `algo-automator.js` — Algorithm Design coding assignments Playwright runner
- `algo-helper.js` — Algorithm Design DOM navigation, language selection, CodeMirror input, and run/attempt inspection
- `algo-progress.js` — solution store loader and local progress tracker (`algo-progress.json`, gitignored)
- `algo-solutions/` — saved verified coding solutions (`assignment-1/` through `assignment-5/` and `index.json`)
- `setup-and-run.ps1` / `run-automator.bat` — Windows prerequisite setup and dual-subject launcher
- `install-agent-tools.ps1` — optional Playwright MCP/CLI tool installer
- `.env.example` — template for `.env`
