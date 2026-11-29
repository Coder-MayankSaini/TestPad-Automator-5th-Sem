const fs = require('fs');
const path = require('path');
const { withActivePage } = require('./cdp-helper');
const { paths } = require('./config');

async function checkSecurityOrAuth(page) {
  const url = page.url();
  if (url.includes('/login')) {
    return { ok: false, reason: 'AUTH_EXPIRED', url };
  }
  const hasCaptcha = await page.evaluate(() => {
    const captchaWidgets = Array.from(
      document.querySelectorAll(
        'iframe[src*="recaptcha"], iframe[src*="hcaptcha"], iframe[src*="turnstile"], .g-recaptcha, .h-captcha, .cf-turnstile, input[name*="captcha" i], img[src*="captcha" i]'
      )
    );
    const anyVisibleWidget = captchaWidgets.some((el) => {
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
    });
    if (anyVisibleWidget) return true;
    const modalText = (document.querySelector('.modal.show')?.innerText || '').toLowerCase();
    return /verify you are human|complete the captcha/.test(modalText);
  });
  if (hasCaptcha) {
    return { ok: false, reason: 'CAPTCHA_DETECTED', url };
  }
  return { ok: true, url };
}

async function inspectCurrentQuestion(page) {
  const guard = await checkSecurityOrAuth(page);
  if (!guard.ok) return guard;

  return await page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

    const currentRow = document.querySelector('.course-question.currentSelectedOpenQues');
    const rowTitle = clean(currentRow?.innerText || '');
    const matchNum = rowTitle.match(/^(\d+)\s+/);
    const questionNumber = matchNum ? Number(matchNum[1]) : null;

    const courseTitle = clean(document.querySelector('.left-side-bar-main-content-title')?.innerText || '');
    const sectionTitle = clean(document.querySelector('.left-side-bar-change-section-container')?.innerText || '');
    const progressText = clean(document.querySelector('#progress-container')?.innerText || '');

    const promptHeader = clean(document.querySelector('#span-choose-any-one')?.innerText || '');
    const questionRaw = clean(document.querySelector('#nav-question')?.innerText || '');
    const questionText = questionRaw.replace(/\bbookmark_border\b/g, '').replace(/\s+/g, ' ').trim();

    const isTutorial = window.location.href.includes('/attempttutorial/');

    const options = Array.from(document.querySelectorAll('.div-radio-btn-choose-answer')).map((div, idx) => {
      const inp = div.querySelector('input');
      const p = div.querySelector('p');
      const dmr = div.querySelector('.dmr');
      return {
        index: idx,
        type: inp?.type || 'radio',
        name: inp?.name || '',
        value: inp?.value || '',
        checked: !!inp?.checked,
        text: clean(p?.innerText || div.innerText),
        feedbackVisible: dmr ? dmr.style.display !== 'none' && dmr.offsetParent !== null : false,
        feedbackText: clean(dmr?.innerText || ''),
        feedbackHtml: dmr ? dmr.innerHTML.trim() : '',
      };
    });

    const resultBanner = clean(document.querySelector('#divMCQResult')?.innerText || '');
    const explanationModal = clean(document.querySelector('.modal.show .modal-body')?.innerText || '');

    const submitBtn = document.querySelector('#executeMCQ');
    const clearBtn = document.querySelector('#unselect_all');
    const nextLink = document.querySelector('a.next-question');
    const prevLink = document.querySelector('a.prev-question');

    const totalItems = document.querySelectorAll('.course-question').length;
    const completedIcons = Array.from(document.querySelectorAll('[id^="questionCompleted"]')).filter(
      (el) => el.innerHTML.trim() !== ''
    ).length;

    return {
      ok: true,
      url: window.location.href,
      courseTitle,
      sectionTitle,
      progressText,
      totalItems,
      completedIcons,
      questionNumber,
      sidebarLabel: rowTitle,
      isTutorial,
      promptHeader,
      questionText,
      options,
      resultBanner,
      explanationModal,
      controls: {
        hasSubmit: !!submitBtn && !submitBtn.disabled,
        hasClear: !!clearBtn && !clearBtn.disabled,
        nextHref: nextLink?.getAttribute('href') || null,
        prevHref: prevLink?.getAttribute('href') || null,
      },
    };
  });
}

async function inspectAttemptsTab(page) {
  const tab = page.locator('#nav-attempts-tab');
  if ((await tab.count()) > 0) {
    await tab.click();
    await page.waitForTimeout(800);
  }
  const attemptsText = await page.locator('#nav-attempts').innerText().catch(() => '');
  const qTab = page.locator('#nav-question-tab');
  if ((await qTab.count()) > 0) {
    await qTab.click();
    await page.waitForTimeout(300);
  }
  return attemptsText.replace(/\s+/g, ' ').trim();
}

async function inspectCapabilitiesAndRules(page) {
  const attemptsText = await inspectAttemptsTab(page);
  const questionState = await inspectCurrentQuestion(page);

  // Check sidebar item statuses (first 10 and summary)
  const sidebarSummary = await page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
    const items = Array.from(document.querySelectorAll('.course-question'));
    const done = [];
    items.forEach((el, i) => {
      const comp = el.querySelector('[id^="questionCompleted"]');
      const stat = el.querySelector('[id^="questionStatus"]');
      const compHtml = comp ? comp.innerHTML.trim() : '';
      const statHtml = stat ? stat.innerHTML.trim() : '';
      if (compHtml || statHtml || i < 5) {
        done.push({
          idx: i + 1,
          id: el.id,
          text: clean(el.innerText),
          compHtml,
          statHtml,
        });
      }
    });
    return { total: items.length, sampleAndDone: done.slice(0, 20) };
  });

  // Check if executeMCQ has attempt limits or practice-mode indicators in inline scripts
  const scriptHints = await page.evaluate(() => {
    const scripts = Array.from(document.querySelectorAll('script'))
      .map((s) => s.textContent || '')
      .join('\n');
    const hasExecuteMCQ = scripts.includes('executeMCQ');
    const lines = scripts
      .split('\n')
      .filter((l) => /executeMCQ|attempt|unselect_all|clr_choices|divMCQResult/i.test(l))
      .slice(0, 40)
      .map((l) => l.trim());
    return { hasExecuteMCQ, lines };
  });

  return { questionState, attemptsText, sidebarSummary, scriptHints };
}

async function selectOptions(page, indices) {
  for (const idx of indices) {
    const row = page.locator('.div-radio-btn-choose-answer').nth(idx);
    await row.scrollIntoViewIfNeeded();
    const input = row.locator('input');
    const isChecked = await input.isChecked();
    if (!isChecked) {
      await row.locator('label.label-choose-answer').click();
      await page.waitForTimeout(250);
    }
  }
  const checkedStates = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.div-radio-btn-choose-answer input')).map((i) => i.checked)
  );
  return checkedStates;
}

async function clearSelection(page) {
  const clearBtn = page.locator('#unselect_all');
  await clearBtn.waitFor({ state: 'visible', timeout: 10000 });
  await clearBtn.click();
  await page.waitForTimeout(400);
  const anyChecked = await page.evaluate(() =>
    Array.from(document.querySelectorAll('.div-radio-btn-choose-answer input')).some((i) => i.checked)
  );
  return { cleared: !anyChecked };
}

async function submitAndReadFeedback(page) {
  const submitBtn = page.locator('#executeMCQ');
  await submitBtn.waitFor({ state: 'visible', timeout: 10000 });

  await submitBtn.click();

  // Testpad submits MCQ via socket.emit('getmcqresult') and updates .mcq-result-text + re-enables #executeMCQ
  await page.waitForFunction(() => {
    const btn = document.querySelector('#executeMCQ');
    const results = document.querySelectorAll('.mcq-result-text');
    const alertModal = document.querySelector('#alertMsgModal.show');
    if (alertModal) return true;
    return results.length > 0 && btn && !btn.disabled;
  }, { timeout: 20000 });

  await page.waitForTimeout(300);
  const state = await inspectCurrentQuestion(page);
  const attemptsText = await inspectAttemptsTab(page);
  return { state, attemptsText };
}

async function goNext(page) {
  const nextBtn = page.locator('a.next-question');
  await nextBtn.waitFor({ state: 'visible', timeout: 10000 });
  const href = await nextBtn.getAttribute('href');
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 25000 }).catch(() => null),
    nextBtn.click(),
  ]);
  await page.waitForFunction(() => {
    const cur = document.querySelector('.course-question.currentSelectedOpenQues');
    const mcqBtn = document.querySelector('#executeMCQ');
    return !!cur && (!!mcqBtn || window.location.href.includes('/attempttutorial/'));
  }, { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(150);
  return { navigatedTo: page.url(), expectedHref: href };
}

async function goToHref(page, href) {
  const fullUrl = href.startsWith('http') ? href : `https://course.testpad.chitkara.edu.in${href}`;
  await page.goto(fullUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(800);
  return page.url();
}

async function main() {
  const cmd = process.argv[2] || 'inspect';
  const arg = process.argv[3];

  const out = await withActivePage(async (page) => {
    if (cmd === 'inspect') {
      return await inspectCapabilitiesAndRules(page);
    }
    if (cmd === 'read') {
      return await inspectCurrentQuestion(page);
    }
    if (cmd === 'select') {
      const indices = (arg || '').split(',').map((n) => Number(n.trim())).filter((n) => !Number.isNaN(n));
      return await selectOptions(page, indices);
    }
    if (cmd === 'clear') {
      return await clearSelection(page);
    }
    if (cmd === 'submit') {
      return await submitAndReadFeedback(page);
    }
    if (cmd === 'next') {
      return await goNext(page);
    }
    if (cmd === 'goto') {
      return await goToHref(page, arg);
    }
    if (cmd === 'screenshot') {
      fs.mkdirSync(paths.artifactsDir, { recursive: true });
      const shot = path.join(paths.artifactsDir, arg || 'testpad-step.png');
      await page.screenshot({ path: shot, fullPage: true });
      return { screenshot: shot };
    }
    if (cmd === 'sidebar-status') {
      const start = Number(process.argv[3] || 0);
      const end = Number(process.argv[4] || 668);
      return await page.evaluate(
        ({ s, e }) => {
          const rows = Array.from(document.querySelectorAll('.course-question'));
          let completed = 0;
          let remaining = 0;
          const slice = [];
          rows.forEach((el, idx) => {
            const done = !!el.querySelector('[id^="questionCompleted"] img');
            if (done) completed += 1;
            else remaining += 1;
            if (idx >= s && idx < e) {
              slice.push({
                num: idx + 1,
                id: el.id,
                text: el.innerText.replace(/\s+/g, ' ').trim(),
                done,
                active: el.className.includes('currentSelectedOpenQues'),
              });
            }
          });
          return { total: rows.length, completed, remaining, slice };
        },
        { s: start, e: end }
      );
    }
    throw new Error(`Unknown command: ${cmd}`);
  });

  console.log(JSON.stringify(out, null, 2));
}

if (require.main === module) {
  main().catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
}

module.exports = {
  checkSecurityOrAuth,
  inspectCurrentQuestion,
  inspectAttemptsTab,
  inspectCapabilitiesAndRules,
  selectOptions,
  clearSelection,
  submitAndReadFeedback,
  goNext,
  goToHref,
};
