const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { chromium } = require('playwright');
const { browserOptions } = require('./config');
const {
  checkSecurityOrAuth,
  inspectCurrentQuestion,
  selectOptions,
  clearSelection,
  goNext,
} = require('./testpad-helper');
const {
  loadProgress,
  saveProgress,
  recordProcessedQuestion,
  recordError,
} = require('./progress');
const {
  loadAnswerBank,
  lookupKnownAnswerIndices,
  recordVerifiedAnswer,
} = require('./answer-bank');

const LOGIN_URL = 'https://login.testpad.chitkara.edu.in/login';
const MAX_RETRIES = 2;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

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

function parseArgs(argv) {
  const opts = {
    limit: Infinity,
    reattemptAll: false,
    manualLogin: false,
    fast: false,
    dryRun: false,
    help: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--limit' && argv[i + 1]) {
      opts.limit = Math.max(1, Number(argv[++i]) || Infinity);
    } else if (a.startsWith('--limit=')) {
      opts.limit = Math.max(1, Number(a.slice('--limit='.length)) || Infinity);
    } else if (a === '--reattempt-all') {
      opts.reattemptAll = true;
    } else if (a === '--manual-login') {
      opts.manualLogin = true;
    } else if (a === '--fast') {
      opts.fast = true;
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

function analyzeFeedback(options) {
  const correctIndices = [];
  let selectedWasCorrect = false;
  let selectedWasWrong = false;

  for (const opt of options) {
    const isMarkedCorrect =
      /text-success/i.test(opt.feedbackHtml) ||
      (/\bcorrect answer\b/i.test(opt.feedbackText) && !/\bincorrect\b/i.test(opt.feedbackText));
    const isMarkedWrong =
      /text-danger/i.test(opt.feedbackHtml) ||
      /\byour answer\b|\bincorrect\b|\bwrong\b/i.test(opt.feedbackText);

    if (isMarkedCorrect) {
      correctIndices.push(opt.index);
      if (opt.checked) selectedWasCorrect = true;
    }
    if (isMarkedWrong && opt.checked) {
      selectedWasWrong = true;
    }
  }

  return {
    correctIndices,
    selectedWasCorrect: selectedWasCorrect && !selectedWasWrong,
    selectedWasWrong,
  };
}

async function waitForFeedback(page) {
  await page.waitForFunction(() => {
    const btn = document.querySelector('#executeMCQ');
    const results = document.querySelectorAll('.mcq-result-text');
    const alertModal = document.querySelector('#alertMsgModal.show, .modal.show');
    if (alertModal && /session expired|verification failed|captcha/i.test(alertModal.innerText || '')) {
      return true;
    }
    return results.length > 0 && btn && !btn.disabled;
  }, null, { timeout: 20000 });
}

async function submitAndInspect(page) {
  await page.waitForFunction(
    () => typeof socket !== 'undefined' && socket && socket.connected,
    null,
    { timeout: 15000 }
  );
  const submitBtn = page.locator('#executeMCQ');
  await submitBtn.waitFor({ state: 'visible', timeout: 10000 });
  await submitBtn.click();
  await waitForFeedback(page);

  const modalText = await page.evaluate(() => {
    const modal = document.querySelector('#alertMsgModal.show, .modal.show');
    return modal ? (modal.innerText || '').replace(/\s+/g, ' ').trim() : null;
  });
  if (modalText && /session expired|login|captcha|verification/i.test(modalText)) {
    throw new Error(`MODAL_STOP: ${modalText}`);
  }

  await sleep(150);
  const after = await inspectCurrentQuestion(page);
  return { after, analysis: analyzeFeedback(after.options) };
}

async function loginAndOpenCourse(page, creds, courseName, sectionName, opts) {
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
    // Clear in-memory references immediately after filling
    creds.id = '';
    creds.password = '';

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      page.locator('#submit').click(),
    ]);
    await page.waitForTimeout(1000);

    if (page.url().includes('/login')) {
      const errMsg = await page.evaluate(() => {
        const alert = document.querySelector('.alert, .noty_body, #alertMsgModal.show, .error');
        return alert ? alert.innerText.replace(/\s+/g, ' ').trim() : 'Invalid credentials or login blocked.';
      });
      throw new Error(`Login failed: ${errMsg}`);
    }
  }

  // Locate target course card on dashboard
  console.log(`Opening course: ${courseName}`);
  const card = page.locator('.learning-module-card', { hasText: courseName }).first();
  await card.waitFor({ state: 'visible', timeout: 25000 });
  await card.scrollIntoViewIfNeeded();

  const titleLink = card.locator('a.course-title').first();
  const titleHref = await titleLink.getAttribute('href');
  const learningContentLink = card.locator('a[data-customtooltip="Learning Content"]').first();

  if (titleHref) {
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      titleLink.click(),
    ]);
  } else {
    // Course is marked 100% done on dashboard; open Learning Content to inspect/reattempt
    const lcHref = await learningContentLink.getAttribute('href');
    if (!lcHref) {
      throw new Error(`Could not find navigation link for course "${courseName}".`);
    }
    if (!opts.reattemptAll) {
      return { alreadyCompletedCourse: true };
    }
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      learningContentLink.click(),
    ]);
    await page.waitForTimeout(1000);
    // Expand target section if collapsed, then open first item inside it
    const sectionHeader = page.getByText(sectionName, { exact: false }).first();
    if ((await sectionHeader.count()) > 0) {
      await sectionHeader.scrollIntoViewIfNeeded();
      await sectionHeader.click().catch(() => {});
      await sleep(500);
    }
    const targetHref = await page.evaluate((secName) => {
      const links = Array.from(document.querySelectorAll('a[href*="/attempt/"]'));
      // Prefer an MCQ/tutorial link whose container mentions secName
      for (const a of links) {
        const containerText = (a.closest('.card, .accordion, [class*="segment"], [class*="section"], div')?.innerText || '');
        if (containerText.includes(secName)) {
          return a.getAttribute('href');
        }
      }
      return links[0]?.getAttribute('href') || null;
    }, sectionName);
    if (!targetHref) {
      throw new Error(`No question links found on Learning Content page for "${sectionName}".`);
    }
    await page.goto(`https://course.testpad.chitkara.edu.in${targetHref}`, {
      waitUntil: 'domcontentloaded',
      timeout: 30000,
    });
  }

  await page.waitForFunction(
    () => (document.querySelector('#segmentName')?.innerText || '').trim().length > 0,
    null,
    { timeout: 20000 }
  );

  // Switch section via #prevSegment / #nextSegment if not already on target section
  let activeSection = await page.evaluate(() =>
    (document.querySelector('#segmentName')?.innerText || '').replace(/\s+/g, ' ').trim()
  );
  console.log(`Active section: ${activeSection}`);
  if (!activeSection.includes(sectionName)) {
    console.log(`Switching to section: ${sectionName}`);
    for (let step = 0; step < 10; step++) {
      await page.evaluate(() => document.querySelector('#prevSegment')?.click());
      await sleep(700);
      activeSection = await page.evaluate(() =>
        (document.querySelector('#segmentName')?.innerText || '').replace(/\s+/g, ' ').trim()
      );
      if (activeSection.includes(sectionName)) break;
    }
    if (!activeSection.includes(sectionName)) {
      for (let step = 0; step < 10; step++) {
        await page.evaluate(() => document.querySelector('#nextSegment')?.click());
        await sleep(700);
        activeSection = await page.evaluate(() =>
          (document.querySelector('#segmentName')?.innerText || '').replace(/\s+/g, ' ').trim()
        );
        if (activeSection.includes(sectionName)) break;
      }
    }
    if (!activeSection.includes(sectionName)) {
      throw new Error(`Could not switch to section "${sectionName}". Current: "${activeSection}".`);
    }
    await page.waitForFunction(() => document.querySelectorAll('.course-question').length > 0, null, {
      timeout: 15000,
    });
    // Navigate to first item of the switched section when reattempting or starting fresh
    const firstItemHref = await page.evaluate(
      () => document.querySelector('.course-question a[href*="/attempt/"]')?.getAttribute('href') || null
    );
    if (firstItemHref) {
      await page.goto(`https://course.testpad.chitkara.edu.in${firstItemHref}`, {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });
      await sleep(500);
    }
  }
  return { alreadyCompletedCourse: false };
}

async function getSidebarQuestionRows(page) {
  await page
    .waitForFunction(() => document.querySelectorAll('.course-question a[href*="/attempt/"]').length > 0, null, {
      timeout: 10000,
    })
    .catch(() => {});
  return await page.evaluate(() =>
    Array.from(document.querySelectorAll('.course-question')).map((row) => ({
      done: !!row.querySelector('[id^="questionCompleted"] img'),
      href: row.querySelector('a[href*="/attempt/"]')?.getAttribute('href') || null,
    }))
  );
}

async function getSidebarCounts(page) {
  const rows = await getSidebarQuestionRows(page);
  let completed = 0;
  let firstUncompletedHref = null;
  for (const row of rows) {
    if (row.done) completed += 1;
    else if (!firstUncompletedHref && row.href) firstUncompletedHref = row.href;
  }
  return {
    total: rows.length,
    completed,
    remaining: rows.length - completed,
    firstUncompletedHref,
  };
}

function splitIntoChunks(items, maxChunks) {
  const n = Math.min(maxChunks, items.length);
  if (n <= 1) return items.length > 0 ? [items] : [];
  const chunks = [];
  const base = Math.floor(items.length / n);
  const rem = items.length % n;
  let offset = 0;
  for (let i = 0; i < n; i++) {
    const size = base + (i < rem ? 1 : 0);
    chunks.push(items.slice(offset, offset + size));
    offset += size;
  }
  return chunks;
}

async function processCurrentMcqStep(page, { courseName, sectionName, skipCompleted, progress, seenUrls }) {
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      const guard = await checkSecurityOrAuth(page);
      if (!guard.ok) {
        recordError(progress, { message: guard.reason, url: guard.url });
        return { stop: true, reason: guard.reason };
      }

      const state = await inspectCurrentQuestion(page);
      if (seenUrls.has(state.url)) {
        return { stop: true, reason: 'LOOP_DETECTED', url: state.url };
      }
      if (state.courseTitle && !state.courseTitle.includes(courseName.slice(0, 18))) {
        return { stop: true, reason: 'WRONG_COURSE', courseTitle: state.courseTitle };
      }
      if (state.sectionTitle && !state.sectionTitle.includes(sectionName)) {
        return { stop: true, reason: 'END_OF_TARGET_SECTION', sectionTitle: state.sectionTitle };
      }

      const topic = state.sidebarLabel.replace(/^\d+\s+(MCQ|Tutorial)\s+/i, '').trim() || 'System Design';

      if (skipCompleted) {
        const doneHere = await page.evaluate(() => {
          const cur = document.querySelector('.course-question.currentSelectedOpenQues');
          return !!cur?.querySelector('[id^="questionCompleted"] img');
        });
        if (doneHere) {
          return { stop: false, skipped: true, url: state.url, hasNext: !!state.controls.nextHref };
        }
      }

      if (state.isTutorial || state.options.length === 0) {
        recordProcessedQuestion(progress, {
          questionNumber: state.questionNumber,
          questionText: state.sidebarLabel || 'Study Material',
          options: [],
          topic,
          selectedOption: 'Study Material',
          isCorrect: true,
        });
        return {
          stop: false,
          url: state.url,
          questionNumber: state.questionNumber,
          topic,
          type: 'tutorial',
          progressText: state.progressText,
          hasNext: !!state.controls.nextHref,
        };
      }

      const knownIndices = lookupKnownAnswerIndices(state.questionText, state.options);
      const initialIndices = knownIndices || [0];

      if (state.options.some((o) => o.checked)) {
        await clearSelection(page).catch(() => {});
      }
      await selectOptions(page, initialIndices);
      await sleep(100);

      const firstAttempt = await submitAndInspect(page);
      if (firstAttempt.analysis.selectedWasCorrect) {
        const finalIndices = firstAttempt.analysis.correctIndices.length > 0
          ? firstAttempt.analysis.correctIndices
          : initialIndices;
        recordVerifiedAnswer({
          questionNumber: state.questionNumber,
          topic,
          questionText: state.questionText,
          options: state.options,
          correctIndices: finalIndices,
        });
        recordProcessedQuestion(progress, {
          questionNumber: state.questionNumber,
          questionText: state.questionText,
          options: state.options.map((o) => o.text),
          topic,
          selectedOption: initialIndices.map((idx) => state.options[idx]?.text).filter(Boolean).join(' | '),
          isCorrect: true,
        });
        return {
          stop: false,
          url: state.url,
          questionNumber: state.questionNumber,
          topic,
          usedBank: !!knownIndices,
          firstTryCorrect: true,
          progressText: firstAttempt.after.progressText,
          hasNext: !!firstAttempt.after.controls.nextHref,
        };
      }

      if (firstAttempt.analysis.correctIndices.length === 0) {
        return { stop: true, reason: 'NO_CORRECT_FEEDBACK_SHOWN', questionNumber: state.questionNumber };
      }

      recordProcessedQuestion(progress, {
        questionNumber: state.questionNumber,
        questionText: state.questionText,
        options: state.options.map((o) => o.text),
        topic,
        selectedOption: initialIndices.map((idx) => state.options[idx]?.text).filter(Boolean).join(' | '),
        isCorrect: false,
      });

      await clearSelection(page);
      await sleep(200);
      await selectOptions(page, firstAttempt.analysis.correctIndices);
      await sleep(150);

      const retryAttempt = await submitAndInspect(page);
      if (!retryAttempt.analysis.selectedWasCorrect) {
        return { stop: true, reason: 'RETRY_NOT_VERIFIED', questionNumber: state.questionNumber };
      }

      recordVerifiedAnswer({
        questionNumber: state.questionNumber,
        topic,
        questionText: state.questionText,
        options: state.options,
        correctIndices: firstAttempt.analysis.correctIndices,
      });
      progress.lastSuccessfullyProcessedQuestion = {
        questionNumber: state.questionNumber,
        questionPreview: String(state.questionText || '').slice(0, 140),
        selectedOption: firstAttempt.analysis.correctIndices.map((idx) => state.options[idx]?.text).filter(Boolean).join(' | '),
        isCorrectAfterRetry: true,
        timestamp: new Date().toISOString(),
      };
      saveProgress(progress);

      return {
        stop: false,
        url: state.url,
        questionNumber: state.questionNumber,
        topic,
        usedBank: false,
        firstTryCorrect: false,
        retriedWithIndices: firstAttempt.analysis.correctIndices,
        progressText: retryAttempt.after.progressText,
        hasNext: !!retryAttempt.after.controls.nextHref,
      };
    } catch (err) {
      const msg = String(err?.message || err);
      if (msg.startsWith('MODAL_STOP:') || attempt === MAX_RETRIES) {
        recordError(progress, { message: msg, url: page.url() });
        return { stop: true, reason: msg };
      }
      await sleep(1500 * (attempt + 1));
    }
  }
}

function recordStepIntoSummary(summary, stepResult, prefix = '') {
  summary.processedInRun += 1;
  if (stepResult.type === 'tutorial') summary.tutorials += 1;
  else if (stepResult.usedBank) summary.answerBankHits += 1;
  else if (stepResult.firstTryCorrect) summary.firstTryCorrectOther += 1;
  else summary.newlyLearnedAndRetried += 1;

  const modeTag = stepResult.type === 'tutorial'
    ? 'Tutorial OK'
    : stepResult.usedBank
      ? 'Bank Hit OK'
      : stepResult.firstTryCorrect
        ? '1st-try OK'
        : `Learned+Retried(${(stepResult.retriedWithIndices || []).join(',')}) OK`;
  console.log(`${prefix}[Q${stepResult.questionNumber}] ${stepResult.topic} | ${modeTag} | ${stepResult.progressText || ''}`);
}

async function run() {
  loadEnvFile();
  const opts = parseArgs(process.argv.slice(2));

  if (opts.help) {
    console.log([
      'Testpad System Design Practice Automator',
      '',
      'Usage: node automator.js [options]',
      '  --fast            Fast mode: spin up up to 4 parallel Chrome windows',
      '  --limit <N>       Process at most N questions in this run',
      '  --reattempt-all   Re-submit even questions already marked complete',
      '  --manual-login    Wait for manual login in the visible browser',
      '  --dry-run         Verify setup, answer bank, and browser launch only',
    ].join('\n'));
    return;
  }

  const courseName = process.env.TESTPAD_COURSE || '24CSE0318-System Design-2024-CSE-5 SEM';
  const sectionName = process.env.TESTPAD_SECTION || 'Study Material Practice MCQ';
  const rateLimitMs = Number(process.env.RATE_LIMIT_MS || 350);
  const skipCompleted = !opts.reattemptAll && String(process.env.SKIP_COMPLETED || 'true').toLowerCase() !== 'false';

  const bank = loadAnswerBank();
  const knownCount = Object.keys(bank.entries || {}).length;
  console.log(`Loaded answer bank: ${knownCount} unique verified questions.`);

  if (opts.dryRun) {
    const browser = await chromium.launch({ ...browserOptions, headless: false });
    await browser.close();
    console.log('DRY_RUN_OK:', JSON.stringify({ courseName, sectionName, knownCount, skipCompleted, rateLimitMs, fast: opts.fast }));
    return;
  }

  const creds = await resolveCredentials(opts);
  const progress = loadProgress();
  const seenUrls = new Set();

  const summary = {
    mode: opts.fast ? 'fast' : 'normal',
    windows: 1,
    processedInRun: 0,
    answerBankHits: 0,
    firstTryCorrectOther: 0,
    newlyLearnedAndRetried: 0,
    tutorials: 0,
    stoppedReason: null,
  };

  const primaryLaunchOpts = opts.fast
    ? { headless: false, slowMo: 40, args: ['--window-size=1080,740', '--window-position=40,30'] }
    : { ...browserOptions, headless: false, slowMo: 50 };

  const browser = await chromium.launch(primaryLaunchOpts);
  const extraBrowsers = [];

  try {
    const context = await browser.newContext({ viewport: null });
    const page = await context.newPage();

    const navStatus = await loginAndOpenCourse(page, creds, courseName, sectionName, opts);
    if (navStatus.alreadyCompletedCourse) {
      summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
      console.log(`Course "${courseName}" is already 100% completed on dashboard (use --reattempt-all to re-run).`);
      return;
    }

    const sidebarRows = await getSidebarQuestionRows(page);
    const completedCount = sidebarRows.filter((r) => r.done).length;
    console.log(`Section "${sectionName}": ${completedCount}/${sidebarRows.length} already completed (${sidebarRows.length - completedCount} remaining).`);

    if (opts.fast) {
      const targetRows = (skipCompleted ? sidebarRows.filter((r) => !r.done) : sidebarRows)
        .filter((r) => !!r.href)
        .slice(0, Number.isFinite(opts.limit) ? opts.limit : undefined);

      if (targetRows.length === 0) {
        summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
        console.log('All items in the target section are already completed.');
        return;
      }

      const chunks = splitIntoChunks(targetRows, 4);
      summary.windows = chunks.length;
      console.log(`Fast mode enabled: spinning up ${chunks.length} parallel Chrome windows for ${targetRows.length} items...`);
      const storageState = await context.storageState();

      const workerJobs = chunks.map(async (chunk, idx) => {
        const prefix = `[W${idx + 1}] `;
        let wPage = page;
        if (idx > 0) {
          const x = 40 + idx * 160;
          const y = 30 + idx * 50;
          const b = await chromium.launch({
            headless: false,
            slowMo: 40,
            args: [`--window-size=1080,740`, `--window-position=${x},${y}`],
          });
          extraBrowsers.push(b);
          const ctx = await b.newContext({ viewport: null, storageState });
          wPage = await ctx.newPage();
        }

        for (const row of chunk) {
          const curPath = (() => {
            try { return new URL(wPage.url()).pathname; } catch { return ''; }
          })();
          if (curPath !== row.href) {
            await wPage.goto(`https://course.testpad.chitkara.edu.in${row.href}`, {
              waitUntil: 'domcontentloaded',
              timeout: 30000,
            });
            await sleep(250);
          }

          const stepResult = await processCurrentMcqStep(wPage, { courseName, sectionName, skipCompleted, progress, seenUrls });
          if (stepResult.stop) {
            summary.stoppedReason = stepResult.reason;
            break;
          }
          if (stepResult.url) seenUrls.add(stepResult.url);
          if (!stepResult.skipped) {
            recordStepIntoSummary(summary, stepResult, prefix);
          }
          await sleep(rateLimitMs);
        }
      });

      await Promise.all(workerJobs);
      if (!summary.stoppedReason) {
        summary.stoppedReason = targetRows.length >= opts.limit ? 'LIMIT_REACHED' : 'ALL_ITEMS_COMPLETED';
      }
      console.log('AUTOMATOR_SUMMARY:', JSON.stringify({
        ...summary,
        answerBankTotal: Object.keys(loadAnswerBank().entries || {}).length,
      }, null, 2));
      return;
    }

    const initialCounts = await getSidebarCounts(page);
    if (skipCompleted) {
      if (!initialCounts.firstUncompletedHref) {
        summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
        console.log('All items in the target section are already completed.');
        return;
      }
      const curPath = new URL(page.url()).pathname;
      if (curPath !== initialCounts.firstUncompletedHref) {
        await page.goto(`https://course.testpad.chitkara.edu.in${initialCounts.firstUncompletedHref}`, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });
        await sleep(300);
      }
    }

    for (let i = 0; i < opts.limit; i++) {
      const stepResult = await processCurrentMcqStep(page, { courseName, sectionName, skipCompleted, progress, seenUrls });

      if (stepResult.stop) {
        summary.stoppedReason = stepResult.reason;
        break;
      }
      if (stepResult.url) seenUrls.add(stepResult.url);

      if (stepResult.skipped) {
        const counts = await getSidebarCounts(page);
        if (!counts.firstUncompletedHref) {
          summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
          break;
        }
        await page.goto(`https://course.testpad.chitkara.edu.in${counts.firstUncompletedHref}`, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });
        await sleep(200);
        i -= 1;
        continue;
      }

      recordStepIntoSummary(summary, stepResult);

      if (!stepResult.hasNext) {
        summary.stoppedReason = 'END_OF_SECTION';
        break;
      }

      await sleep(rateLimitMs);
      await goNext(page);
    }

    const finalCounts = await getSidebarCounts(page).catch(() => null);
    console.log('AUTOMATOR_SUMMARY:', JSON.stringify({
      ...summary,
      sectionStatus: finalCounts,
      answerBankTotal: Object.keys(loadAnswerBank().entries || {}).length,
    }, null, 2));
  } finally {
    await Promise.all([browser, ...extraBrowsers].map((b) => b.close().catch(() => {})));
  }
}

run().catch((err) => {
  console.error('Automator error:', err.stack || err.message);
  process.exit(1);
});
