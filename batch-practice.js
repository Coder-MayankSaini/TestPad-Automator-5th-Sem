const { withActivePage } = require('./cdp-helper');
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
  lookupKnownAnswerIndices,
  recordVerifiedAnswer,
} = require('./answer-bank');

const BATCH_LIMIT = Number(process.argv[2] || 10);
const RATE_LIMIT_MS = Number(process.env.RATE_LIMIT_MS || 350);
const MAX_RETRIES = 2;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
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
  }, { timeout: 20000 });
}

async function checkAlertModal(page) {
  return await page.evaluate(() => {
    const modal = document.querySelector('#alertMsgModal.show, .modal.show');
    if (!modal) return null;
    return (modal.innerText || '').replace(/\s+/g, ' ').trim();
  });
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

async function submitAndInspect(page) {
  await page.waitForFunction(
    () => typeof socket !== 'undefined' && socket && socket.connected,
    { timeout: 15000 }
  );
  const submitBtn = page.locator('#executeMCQ');
  await submitBtn.waitFor({ state: 'visible', timeout: 10000 });
  await submitBtn.click();
  await waitForFeedback(page);

  const modalText = await checkAlertModal(page);
  if (modalText && /session expired|login|captcha|verification/i.test(modalText)) {
    throw new Error(`MODAL_STOP: ${modalText}`);
  }

  await sleep(200);
  const after = await inspectCurrentQuestion(page);
  return { after, analysis: analyzeFeedback(after.options) };
}

async function processOneQuestion(page, progress, seenUrls) {
  const guard = await checkSecurityOrAuth(page);
  if (!guard.ok) {
    recordError(progress, { message: guard.reason, url: guard.url });
    return { stop: true, reason: guard.reason };
  }

  const state = await inspectCurrentQuestion(page);
  const url = state.url;

  if (seenUrls.has(url)) {
    return { stop: true, reason: 'LOOP_DETECTED', url };
  }

  // Guard against wandering outside the target course/section
  if (state.courseTitle && !state.courseTitle.includes('24CSE0318-System Design')) {
    return { stop: true, reason: 'WRONG_COURSE', courseTitle: state.courseTitle };
  }
  if (state.sectionTitle && !state.sectionTitle.includes('Study Material Practice MCQ')) {
    return { stop: true, reason: 'END_OF_TARGET_SECTION', sectionTitle: state.sectionTitle };
  }

  const topic = state.sidebarLabel.replace(/^\d+\s+(MCQ|Tutorial)\s+/i, '').trim() || 'System Design';

  // Skip already-completed items (green check in sidebar) to avoid unnecessary requests
  const alreadyCompletedInSidebar = await page.evaluate(() => {
    const cur = document.querySelector('.course-question.currentSelectedOpenQues');
    const icon = cur?.querySelector('[id^="questionCompleted"] img');
    return !!icon;
  });
  if (alreadyCompletedInSidebar) {
    return {
      stop: false,
      url,
      skipped: true,
      questionNumber: state.questionNumber,
      topic,
      progressText: state.progressText,
      hasNext: !!state.controls.nextHref,
    };
  }

  // Handle tutorial or non-MCQ layouts gracefully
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
      url,
      questionNumber: state.questionNumber,
      topic,
      type: 'tutorial',
      hasNext: !!state.controls.nextHref,
    };
  }

  // Use saved answer bank if already known; otherwise try option 0
  const knownIndices = lookupKnownAnswerIndices(state.questionText, state.options);
  const initialIndices = knownIndices || [0];

  const hadPrechecked = state.options.some((o) => o.checked);
  if (hadPrechecked) {
    await clearSelection(page).catch(() => {});
  }
  await selectOptions(page, initialIndices);
  await sleep(100);

  const firstAttempt = await submitAndInspect(page);
  const { analysis } = firstAttempt;

  if (analysis.selectedWasCorrect) {
    recordVerifiedAnswer({
      questionNumber: state.questionNumber,
      topic,
      questionText: state.questionText,
      options: state.options,
      correctIndices: analysis.correctIndices.length > 0 ? analysis.correctIndices : initialIndices,
    });
    recordProcessedQuestion(progress, {
      questionNumber: state.questionNumber,
      questionText: state.questionText,
      options: state.options.map((o) => o.text),
      topic,
      selectedOption: initialIndices.map((i) => state.options[i]?.text).filter(Boolean).join(' | '),
      isCorrect: true,
    });
    return {
      stop: false,
      url,
      questionNumber: state.questionNumber,
      topic,
      usedAnswerBank: !!knownIndices,
      firstTryCorrect: true,
      finalVerified: true,
      progressText: firstAttempt.after.progressText,
      hasNext: !!firstAttempt.after.controls.nextHref,
    };
  }

  // Incorrect on first try: record initial incorrect + topic, Clear selection, select revealed right option(s), re-submit
  if (analysis.correctIndices.length === 0) {
    recordError(progress, {
      message: `No correctIndices returned on Q${state.questionNumber}`,
      url,
    });
    return { stop: true, reason: 'NO_CORRECT_FEEDBACK_SHOWN', questionNumber: state.questionNumber };
  }

  recordProcessedQuestion(progress, {
    questionNumber: state.questionNumber,
    questionText: state.questionText,
    options: state.options.map((o) => o.text),
    topic,
    selectedOption: initialIndices.map((i) => state.options[i]?.text).filter(Boolean).join(' | '),
    isCorrect: false,
  });

  await clearSelection(page);
  await sleep(250);
  await selectOptions(page, analysis.correctIndices);
  await sleep(200);

  const retryAttempt = await submitAndInspect(page);
  const verified = retryAttempt.analysis.selectedWasCorrect;

  if (verified) {
    recordVerifiedAnswer({
      questionNumber: state.questionNumber,
      topic,
      questionText: state.questionText,
      options: state.options,
      correctIndices: analysis.correctIndices,
    });
  }

  // Update lastSuccessfullyProcessedQuestion with the verified retry
  progress.lastSuccessfullyProcessedQuestion = {
    questionNumber: state.questionNumber,
    questionPreview: String(state.questionText || '').slice(0, 140),
    selectedOption: analysis.correctIndices.map((i) => state.options[i]?.text).filter(Boolean).join(' | '),
    isCorrectAfterRetry: verified,
    timestamp: new Date().toISOString(),
  };
  saveProgress(progress);

  if (!verified) {
    recordError(progress, {
      message: `Retry verification failed on Q${state.questionNumber}`,
      url,
    });
    return { stop: true, reason: 'RETRY_NOT_VERIFIED', questionNumber: state.questionNumber };
  }

  return {
    stop: false,
    url,
    questionNumber: state.questionNumber,
    topic,
    firstTryCorrect: false,
    retriedWithIndices: analysis.correctIndices,
    finalVerified: verified,
    progressText: retryAttempt.after.progressText,
    hasNext: !!retryAttempt.after.controls.nextHref,
  };
}

async function runBatch() {
  const progress = loadProgress();
  const seenUrls = new Set();
  const summary = {
    processedInRun: 0,
    firstTryCorrect: 0,
    retriedAndVerified: 0,
    tutorials: 0,
    stoppedReason: null,
    results: [],
  };

  await withActivePage(async (page) => {
    // Jump to the first uncompleted item in the sidebar so nothing is missed
    const firstUncompletedHref = await page.evaluate(() => {
      const rows = Array.from(document.querySelectorAll('.course-question'));
      for (const row of rows) {
        const done = !!row.querySelector('[id^="questionCompleted"] img');
        if (!done) {
          const link = row.querySelector('a[href*="/attempt/"]');
          if (link) return link.getAttribute('href');
        }
      }
      return null;
    });

    if (!firstUncompletedHref) {
      summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
      return;
    }

    const currentHref = new URL(page.url()).pathname;
    if (currentHref !== firstUncompletedHref) {
      const fullUrl = `https://course.testpad.chitkara.edu.in${firstUncompletedHref}`;
      await page.goto(fullUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
      await page.waitForFunction(() => {
        const cur = document.querySelector('.course-question.currentSelectedOpenQues');
        const mcqBtn = document.querySelector('#executeMCQ');
        return !!cur && (!!mcqBtn || window.location.href.includes('/attempttutorial/'));
      }, { timeout: 15000 }).catch(() => {});
      await sleep(200);
    }

    for (let i = 0; i < BATCH_LIMIT; i++) {
      let res;
      for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
          res = await processOneQuestion(page, progress, seenUrls);
          break;
        } catch (err) {
          const msg = String(err?.message || err);
          if (msg.startsWith('MODAL_STOP:')) {
            recordError(progress, { message: msg, url: page.url() });
            res = { stop: true, reason: msg };
            break;
          }
          if (attempt === MAX_RETRIES) {
            recordError(progress, { message: msg, url: page.url() });
            res = { stop: true, reason: `ERROR_AFTER_RETRIES: ${msg}` };
            break;
          }
          await sleep(1500 * (attempt + 1));
        }
      }

      if (res.stop) {
        summary.stoppedReason = res.reason;
        break;
      }
      if (res.url) seenUrls.add(res.url);

      if (res.skipped) {
        const nextUncompletedHref = await page.evaluate(() => {
          const rows = Array.from(document.querySelectorAll('.course-question'));
          for (const row of rows) {
            const done = !!row.querySelector('[id^="questionCompleted"] img');
            if (!done) {
              const link = row.querySelector('a[href*="/attempt/"]');
              if (link) return link.getAttribute('href');
            }
          }
          return null;
        });
        if (!nextUncompletedHref) {
          summary.stoppedReason = 'ALL_ITEMS_COMPLETED';
          break;
        }
        await page.goto(`https://course.testpad.chitkara.edu.in${nextUncompletedHref}`, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });
        await sleep(250);
        i -= 1; // Do not count skipped already-completed questions against batch limit
        continue;
      }

      summary.processedInRun += 1;
      if (res.type === 'tutorial') summary.tutorials += 1;
      else if (res.firstTryCorrect) summary.firstTryCorrect += 1;
      else summary.retriedAndVerified += 1;

      summary.results.push(res);
      console.log(
        `[Q${res.questionNumber}] ${res.topic} | ${res.firstTryCorrect ? '1st-try OK' : `retried(${(res.retriedWithIndices || []).join(',')}) OK`} | ${res.progressText || ''}`
      );

      if (!res.hasNext) {
        summary.stoppedReason = 'NO_NEXT_BUTTON';
        break;
      }

      if (i < BATCH_LIMIT - 1) {
        await sleep(RATE_LIMIT_MS);
        await goNext(page);
      } else {
        // Advance cleanly to next unattempted question so resume starts at the next one
        await sleep(RATE_LIMIT_MS);
        await goNext(page);
      }
    }
  });

  console.log('BATCH_SUMMARY:', JSON.stringify({
    processedInRun: summary.processedInRun,
    firstTryCorrect: summary.firstTryCorrect,
    retriedAndVerified: summary.retriedAndVerified,
    tutorials: summary.tutorials,
    stoppedReason: summary.stoppedReason,
    recentResults: summary.results.slice(-15),
    progressTotals: {
      currentQuestionNumber: progress.currentQuestionNumber,
      totalQuestionsProcessed: progress.totalQuestionsProcessed,
      correctAnswers: progress.correctAnswers,
      incorrectAnswers: progress.incorrectAnswers,
      topicsRequiringRevision: progress.topicsRequiringRevision,
    },
  }, null, 2));
}

runBatch().catch((err) => {
  console.error('Batch runner fatal error:', err.message);
  process.exit(1);
});
