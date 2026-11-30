const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { chromium } = require('playwright');
const { browserOptions } = require('./config');
const { checkSecurityOrAuth } = require('./testpad-helper');
const {
  DEFAULT_ALGO_COURSE,
  sleep,
  openCourseAssignmentsTab,
  getFirstAttemptHrefFromAssignmentsTab,
  openAssignmentSegment,
  getAssignmentSidebarQuestions,
  waitForCodingPageReady,
  inspectCurrentCodingQuestion,
  selectLanguageForSolution,
  setEditorCode,
  submitAndInspectCoding,
  moveToQuestion,
} = require('./algo-helper');
const {
  loadAlgoProgress,
  saveAlgoProgress,
  recordAlgoQuestionResult,
  recordAlgoError,
  loadSolutionStore,
  lookupSolution,
} = require('./algo-progress');

const LOGIN_URL = 'https://login.testpad.chitkara.edu.in/login';
const MAX_RETRIES = 2;

function loadEnvFile(envPath = path.join(__dirname, '.env')) {
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIdx = line.indexOf('=');
    if (eqIdx === -1) continue;
    const key = line.slice(0, eqIdx).trim();
    let val = line.slice(eqIdx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (!(key in process.env) || process.env[key] === '') {
      process.env[key] = val;
    }
  }
}

function parseAssignmentsArg(raw) {
  const parts = String(raw || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map(Number);

  if (parts.length === 0 || parts.some((n) => !Number.isInteger(n) || n < 1 || n > 5)) {
    throw new Error(`Invalid --assignment value "${raw}". Expected 1..5 (e.g. --assignment 3).`);
  }
  return Array.from(new Set(parts)).sort((a, b) => a - b);
}

function parseArgs(argv) {
  const opts = {
    assignments: [1, 2, 3, 4, 5],
    limit: Infinity,
    reattemptAll: false,
    manualLogin: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--assignment' && argv[i + 1]) {
      opts.assignments = parseAssignmentsArg(argv[++i]);
    } else if (a.startsWith('--assignment=')) {
      opts.assignments = parseAssignmentsArg(a.slice('--assignment='.length));
    } else if (a === '--limit' && argv[i + 1]) {
      opts.limit = Math.max(1, Number(argv[++i]) || Infinity);
    } else if (a.startsWith('--limit=')) {
      opts.limit = Math.max(1, Number(a.slice('--limit='.length)) || Infinity);
    } else if (a === '--reattempt-all') {
      opts.reattemptAll = true;
    } else if (a === '--manual-login') {
      opts.manualLogin = true;
    } else if (a === '--dry-run') {
      opts.dryRun = true;
    } else if (a === '--help' || a === '-h') {
      opts.help = true;
    }
  }

  return opts;
}

function promptQuestion(query, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
      terminal: true,
    });
    if (hidden && process.stdin.isTTY) {
      const origWrite = rl._writeToOutput;
      rl._writeToOutput = function maskedWrite(str) {
        if (str.startsWith(query)) origWrite.call(rl, query);
        else if (str === '\r\n' || str === '\n' || str === '\r') origWrite.call(rl, str);
        else origWrite.call(rl, '*');
      };
    }
    rl.question(query, (answer) => {
      rl.close();
      if (hidden) process.stdout.write('\n');
      resolve(answer.trim());
    });
  });
}

async function resolveCredentials(opts) {
  if (opts.manualLogin) return { id: null, password: null };
  let id = (process.env.TESTPAD_ID || '').trim();
  let password = (process.env.TESTPAD_PASSWORD || '').trim();

  if (!id) {
    if (!process.stdin.isTTY) {
      throw new Error('TESTPAD_ID is missing. Set TESTPAD_ID in .env or run interactively.');
    }
    id = await promptQuestion('Enter Testpad Enrollment ID / Email: ', false);
  }
  if (!password) {
    if (!process.stdin.isTTY) {
      throw new Error('TESTPAD_PASSWORD is missing. Set TESTPAD_PASSWORD in .env or run interactively.');
    }
    password = await promptQuestion('Enter Testpad Password: ', true);
  }
  if (!id || !password) {
    throw new Error('Both Testpad ID and password are required.');
  }
  return { id, password };
}

async function loginAndOpenAssignments(page, creds, courseName, opts) {
  console.log('Opening login page...');
  await page.goto(LOGIN_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });

  if (opts.manualLogin) {
    console.log('Manual login mode: please sign in inside the visible Chromium window...');
    await page.waitForURL((url) => !url.toString().includes('/login'), { timeout: 300000 });
  } else {
    const guard = await checkSecurityOrAuth(page);
    if (guard.reason === 'CAPTCHA_DETECTED') {
      throw new Error('CAPTCHA detected on login page. Please use --manual-login.');
    }
    console.log('Submitting credentials...');
    await page.locator('#email').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('#email').fill(creds.id);
    await page.locator('#password').fill(creds.password);
    creds.id = '';
    creds.password = '';

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      page.locator('#submit').click(),
    ]);
    await sleep(1000);

    if (page.url().includes('/login')) {
      const errMsg = await page.evaluate(() => {
        const alert = document.querySelector('.alert, .noty_body, #alertMsgModal.show, .error');
        return alert ? alert.innerText.replace(/\s+/g, ' ').trim() : 'Invalid credentials or login blocked.';
      });
      throw new Error(`Login failed: ${errMsg}`);
    }
  }

  console.log(`Opening course Learning Content -> Assignments: ${courseName}`);
  return await openCourseAssignmentsTab(page, courseName);
}

async function run() {
  loadEnvFile();
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    console.log([
      'Testpad Algorithm Design Assignments Automator (24CSE0317)',
      '',
      'Usage: node algo-automator.js [options]',
      '  --assignment <1-5>  Run only assignment N (or comma-separated list, default: 1..5)',
      '  --limit <N>         Process at most N questions in this run',
      '  --reattempt-all     Re-submit even questions already marked complete',
      '  --manual-login      Wait for manual login in the visible browser',
      '  --dry-run           Verify setup, solution bank, and browser launch only',
      '  --help, -h          Show this help message',
    ].join('\n'));
    return;
  }

  const courseName = process.env.TESTPAD_ALGO_COURSE || DEFAULT_ALGO_COURSE;
  const rateLimitMs = Number(process.env.RATE_LIMIT_MS || 400);
  const skipCompleted = !opts.reattemptAll && String(process.env.SKIP_COMPLETED || 'true').toLowerCase() !== 'false';

  const store = loadSolutionStore();
  console.log(
    `Loaded algo-solutions: ${store.total} saved solutions (${Object.entries(store.countsByAssignment)
      .map(([k, v]) => `A${k}:${v}`)
      .join(', ')})`
  );

  if (opts.dryRun) {
    const browser = await chromium.launch({ ...browserOptions, headless: false });
    await browser.close();
    console.log(
      'DRY_RUN_OK:',
      JSON.stringify({
        courseName,
        assignments: opts.assignments,
        limit: Number.isFinite(opts.limit) ? opts.limit : null,
        skipCompleted,
        rateLimitMs,
        solutionsTotal: store.total,
        countsByAssignment: store.countsByAssignment,
      })
    );
    return;
  }

  if (store.total === 0) {
    throw new Error('No solution files found in algo-solutions/assignment-{1..5}/. Sync verified solutions first.');
  }

  const creds = await resolveCredentials(opts);
  const progress = loadAlgoProgress();

  const summary = {
    assignmentsAttempted: [],
    processedInRun: 0,
    passed: 0,
    failed: 0,
    skippedCompleted: 0,
    missingSolution: 0,
    stoppedReason: null,
  };

  const browser = await chromium.launch({
    ...browserOptions,
    headless: false,
    slowMo: 50,
  });

  try {
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();

    const assignmentsTabUrl = await loginAndOpenAssignments(page, creds, courseName, opts);

    // Open the first target assignment from the Assignments tab, then step through segments
    const firstAssignment = opts.assignments[0];
    const firstHref = await getFirstAttemptHrefFromAssignmentsTab(page, firstAssignment);
    await page.goto(`https://course.testpad.chitkara.edu.in${firstHref}`, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    });
    await waitForCodingPageReady(page);

    for (const assignmentNum of opts.assignments) {
      if (summary.processedInRun >= opts.limit || summary.stoppedReason) break;

      await openAssignmentSegment(page, assignmentNum, assignmentsTabUrl);
      summary.assignmentsAttempted.push(assignmentNum);

      const rows = await getAssignmentSidebarQuestions(page);
      const alreadyDoneCount = rows.filter((r) => r.done).length;
      const targetRows = skipCompleted ? rows.filter((r) => !r.done) : rows;

      console.log(
        `Assignment ${assignmentNum}: ${alreadyDoneCount}/${rows.length} completed, ${targetRows.length} queued.`
      );
      progress.assignments[`assignment-${assignmentNum}`] = {
        total: rows.length,
        completedBeforeRun: alreadyDoneCount,
        updatedAt: new Date().toISOString(),
      };
      saveAlgoProgress(progress);

      if (skipCompleted) {
        summary.skippedCompleted += alreadyDoneCount;
      }

      if (targetRows.length === 0) {
        console.log(`Assignment ${assignmentNum}: all questions already completed -> skipping.`);
        continue;
      }

      for (const row of targetRows) {
        if (summary.processedInRun >= opts.limit || summary.stoppedReason) break;
        if (!row.href || !row.questionId) {
          console.log(`[A${assignmentNum} Q${row.num}] Missing question link/ID -> skipping.`);
          continue;
        }

        const solution = lookupSolution(store, assignmentNum, row.questionId);
        if (!solution) {
          summary.missingSolution += 1;
          console.log(`[A${assignmentNum} Q${row.num}] No saved solution for ${row.questionId} -> skipping.`);
          recordAlgoQuestionResult(progress, {
            assignmentNumber: assignmentNum,
            questionNumber: row.num,
            questionId: row.questionId,
            title: row.text,
            status: 'missing_solution',
            error: 'No saved solution file matching questionId',
          });
          continue;
        }

        const code = fs.readFileSync(solution.absPath, 'utf8');
        let stepResult = null;

        for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
          try {
            await moveToQuestion(page, row.href);

            const state = await inspectCurrentCodingQuestion(page);
            if (!state.ok) {
              recordAlgoError(progress, { message: state.reason, url: state.url });
              stepResult = { stop: true, reason: state.reason };
              break;
            }

            if (skipCompleted && state.sidebarDone) {
              summary.skippedCompleted += 1;
              console.log(`[A${assignmentNum} Q${row.num}] Already completed on page -> skipped.`);
              stepResult = { stop: false, skipped: true };
              break;
            }

            // Select Java first / C++ fallback matching saved solution language
            const langRes = await selectLanguageForSolution(page, solution.language);
            if (!langRes.ok) {
              summary.failed += 1;
              recordAlgoQuestionResult(progress, {
                assignmentNumber: assignmentNum,
                questionNumber: row.num,
                questionId: row.questionId,
                title: state.title || row.text,
                language: solution.language,
                status: 'failed',
                error: langRes.reason,
                solutionFile: solution.file,
              });
              console.log(`[A${assignmentNum} Q${row.num}] FAIL | ${langRes.reason}`);
              stepResult = { stop: false, skipped: false, counted: true };
              break;
            }

            const setRes = await setEditorCode(page, code);
            if (!setRes.matches) {
              throw new Error('Editor content verification mismatch after setValue.');
            }
            await sleep(150);

            const execRes = await submitAndInspectCoding(page);
            summary.processedInRun += 1;

            if (execRes.passed) {
              summary.passed += 1;
              recordAlgoQuestionResult(progress, {
                assignmentNumber: assignmentNum,
                questionNumber: row.num,
                questionId: row.questionId,
                title: state.title || row.text,
                language: langRes.language,
                status: 'completed',
                attemptsText: execRes.attemptsText || 'Passed',
                solutionFile: solution.file,
              });
              console.log(
                `[A${assignmentNum} Q${row.num}] PASS | ${state.title || row.text} | ${langRes.language} | ${execRes.attemptsText || 'OK'}`
              );
            } else {
              summary.failed += 1;
              recordAlgoQuestionResult(progress, {
                assignmentNumber: assignmentNum,
                questionNumber: row.num,
                questionId: row.questionId,
                title: state.title || row.text,
                language: langRes.language,
                status: 'failed',
                attemptsText: execRes.attemptsText || 'Failed',
                error: execRes.attemptsText || execRes.consoleText || 'Did not pass all test cases',
                solutionFile: solution.file,
              });
              console.log(
                `[A${assignmentNum} Q${row.num}] FAIL | ${state.title || row.text} | ${execRes.attemptsText || 'Check attempts'}`
              );
            }

            stepResult = { stop: false, skipped: false, counted: true };
            break;
          } catch (err) {
            const msg = String(err?.message || err);
            if (msg.startsWith('MODAL_STOP:') || attempt === MAX_RETRIES) {
              recordAlgoError(progress, { message: msg, url: page.url() });
              if (msg.startsWith('MODAL_STOP:')) {
                stepResult = { stop: true, reason: msg };
              } else {
                summary.failed += 1;
                summary.processedInRun += 1;
                console.log(`[A${assignmentNum} Q${row.num}] ERROR | ${msg}`);
                stepResult = { stop: false, skipped: false, counted: true };
              }
              break;
            }
            await sleep(1500 * (attempt + 1));
          }
        }

        if (stepResult?.stop) {
          summary.stoppedReason = stepResult.reason;
          break;
        }

        await sleep(rateLimitMs);
      }
    }

    if (!summary.stoppedReason) {
      summary.stoppedReason = summary.processedInRun >= opts.limit ? 'LIMIT_REACHED' : 'COMPLETED';
    }

    console.log('ALGO_AUTOMATOR_SUMMARY:', JSON.stringify(summary, null, 2));
  } finally {
    await browser.close();
  }
}

run().catch((err) => {
  console.error('Algo automator error:', err.stack || err.message);
  process.exit(1);
});
