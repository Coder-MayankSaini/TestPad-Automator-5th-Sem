const { withActivePage } = require('./cdp-helper');
const {
  checkSecurityOrAuth,
  inspectCurrentQuestion,
  selectOptions,
  clearSelection,
  submitAndReadFeedback,
  goNext,
  goToHref,
} = require('./testpad-helper');
const {
  loadProgress,
  saveProgress,
  recordProcessedQuestion,
  recordError,
} = require('./progress');

const DEFAULT_RATE_LIMIT_MS = 1500;
const MAX_RETRIES = 2;

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetries(fn, progress, url) {
  let lastErr;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
      const msg = String(err?.message || err);
      const isTransient = /timeout|net::|ECONNRESET|ECONNREFUSED|Target closed|Execution context/i.test(msg);
      if (!isTransient || attempt === MAX_RETRIES) {
        recordError(progress, { message: msg, url });
        throw err;
      }
      await sleep(1500 * (attempt + 1));
    }
  }
  throw lastErr;
}

function parseFeedback(state) {
  const optFeedbacks = state.options.filter((o) => o.feedbackVisible || o.feedbackText || o.feedbackHtml);
  const anyCorrect = optFeedbacks.some(
    (o) => /correct_result|text-success/i.test(o.feedbackHtml) || /\bcorrect\b/i.test(o.feedbackText) && !/\bincorrect\b/i.test(o.feedbackText)
  );
  const anyIncorrect = optFeedbacks.some(
    (o) => /incorrect|wrong|text-danger/i.test(o.feedbackHtml) || /\b(incorrect|wrong)\b/i.test(o.feedbackText)
  );
  const banner = `${state.resultBanner || ''} ${state.explanationModal || ''}`.trim();
  const isCorrect = anyCorrect && !anyIncorrect ? true : anyIncorrect ? false : null;
  return { isCorrect, optFeedbacks, banner };
}

async function readCurrentWithGuards() {
  const progress = loadProgress();
  return await withActivePage(async (page) => {
    const guard = await checkSecurityOrAuth(page);
    if (!guard.ok) {
      recordError(progress, { message: guard.reason, url: guard.url });
      return { stopped: true, reason: guard.reason, progress };
    }

    const state = await withRetries(() => inspectCurrentQuestion(page), progress, page.url());
    return { stopped: false, state, progress };
  });
}

async function submitIndicesAndTrack(indices) {
  const progress = loadProgress();
  return await withActivePage(async (page) => {
    const guard = await checkSecurityOrAuth(page);
    if (!guard.ok) {
      recordError(progress, { message: guard.reason, url: guard.url });
      return { stopped: true, reason: guard.reason, progress };
    }

    const before = await withRetries(() => inspectCurrentQuestion(page), progress, page.url());
    if (before.isTutorial) {
      const rec = recordProcessedQuestion(progress, {
        questionNumber: before.questionNumber,
        questionText: before.sidebarLabel || 'Tutorial',
        options: [],
        topic: before.sidebarLabel,
        selectedOption: 'Tutorial',
        isCorrect: true,
      });
      return { isTutorial: true, before, rec, progress };
    }

    // Clear any existing selection first if needed, then select requested indices
    await clearSelection(page).catch(() => {});
    await sleep(300);
    await selectOptions(page, indices);
    await sleep(DEFAULT_RATE_LIMIT_MS);

    const { state, attemptsText } = await withRetries(() => submitAndReadFeedback(page), progress, page.url());
    const feedback = parseFeedback(state);

    const selectedText = indices.map((i) => state.options[i]?.text).filter(Boolean).join(' | ');
    const topic = state.sidebarLabel.replace(/^\d+\s+(MCQ|Tutorial)\s+/i, '').trim() || 'System Design';

    const rec = recordProcessedQuestion(progress, {
      questionNumber: state.questionNumber,
      questionText: state.questionText,
      options: state.options.map((o) => o.text),
      topic,
      selectedOption: selectedText,
      isCorrect: feedback.isCorrect,
    });

    return {
      stopped: false,
      questionNumber: state.questionNumber,
      feedback,
      attemptsText,
      progressText: state.progressText,
      duplicateDetected: rec.alreadySeen,
      progress,
    };
  });
}

async function clearAndRetry(indices) {
  const progress = loadProgress();
  return await withActivePage(async (page) => {
    const guard = await checkSecurityOrAuth(page);
    if (!guard.ok) {
      recordError(progress, { message: guard.reason, url: guard.url });
      return { stopped: true, reason: guard.reason };
    }
    await clearSelection(page);
    await sleep(400);
    await selectOptions(page, indices);
    await sleep(DEFAULT_RATE_LIMIT_MS);
    const { state, attemptsText } = await withRetries(() => submitAndReadFeedback(page), progress, page.url());
    const feedback = parseFeedback(state);
    return { questionNumber: state.questionNumber, feedback, attemptsText, progressText: state.progressText };
  });
}

async function advanceNext(expectedSeenUrls = new Set()) {
  const progress = loadProgress();
  return await withActivePage(async (page) => {
    const guard = await checkSecurityOrAuth(page);
    if (!guard.ok) {
      recordError(progress, { message: guard.reason, url: guard.url });
      return { stopped: true, reason: guard.reason };
    }
    const prevUrl = page.url();
    await sleep(DEFAULT_RATE_LIMIT_MS);
    const nav = await withRetries(() => goNext(page), progress, prevUrl);
    if (nav.navigatedTo === prevUrl || expectedSeenUrls.has(nav.navigatedTo)) {
      return { stopped: true, reason: 'LOOP_OR_END_OF_SECTION', url: nav.navigatedTo };
    }
    const nextState = await inspectCurrentQuestion(page);
    return { stopped: false, nextState };
  });
}

async function resumeFromLast() {
  const progress = loadProgress();
  const last = progress.lastSuccessfullyProcessedQuestion;
  if (!last) {
    return { resumed: false, message: 'No previous question recorded in progress file.' };
  }
  return await withActivePage(async (page) => {
    const guard = await checkSecurityOrAuth(page);
    if (!guard.ok) return { stopped: true, reason: guard.reason };

    const targetIdx = Math.max(0, Number(last.questionNumber || 1));
    const items = await page.evaluate(() =>
      Array.from(document.querySelectorAll('.course-question a[href*="/attempt/"]')).map((a) => a.getAttribute('href'))
    );
    const nextHref = items[targetIdx] || null;
    if (!nextHref) {
      return { resumed: false, message: 'Could not locate next item href from sidebar.' };
    }
    await goToHref(page, nextHref);
    const state = await inspectCurrentQuestion(page);
    return { resumed: true, state, progress };
  });
}

if (require.main === module) {
  const cmd = process.argv[2] || 'read';
  const arg = process.argv[3];

  let promise;
  if (cmd === 'read') {
    promise = readCurrentWithGuards();
  } else if (cmd === 'submit') {
    const indices = (arg || '').split(',').map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
    promise = submitIndicesAndTrack(indices);
  } else if (cmd === 'retry') {
    const indices = (arg || '').split(',').map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
    promise = clearAndRetry(indices);
  } else if (cmd === 'next') {
    promise = advanceNext();
  } else if (cmd === 'resume') {
    promise = resumeFromLast();
  } else {
    console.error('Usage: node practice-runner.js [read|submit <idx>|retry <idx>|next|resume]');
    process.exit(1);
  }

  promise
    .then((res) => console.log(JSON.stringify(res, null, 2)))
    .catch((err) => {
      console.error('Runner error:', err.message);
      process.exit(1);
    });
}

module.exports = {
  parseFeedback,
  readCurrentWithGuards,
  submitIndicesAndTrack,
  clearAndRetry,
  advanceNext,
  resumeFromLast,
};
