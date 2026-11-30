const { checkSecurityOrAuth } = require('./testpad-helper');

const COURSE_BASE_URL = 'https://course.testpad.chitkara.edu.in';
const DEFAULT_ALGO_COURSE = '24CSE0317- Algorithm Design & Implementation-2024-CSE-5 SEM';

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function openCourseAssignmentsTab(page, courseName = DEFAULT_ALGO_COURSE) {
  let card = page.locator('.learning-module-card', { hasText: courseName }).first();
  if ((await card.count()) === 0) {
    card = page.locator('.learning-module-card', { hasText: '24CSE0317' }).first();
  }
  await card.waitFor({ state: 'visible', timeout: 25000 });
  await card.scrollIntoViewIfNeeded();

  const lcIcon = card.locator('a[data-customtooltip="Learning Content"]').first();
  await lcIcon.waitFor({ state: 'visible', timeout: 10000 });
  await Promise.all([
    page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
    lcIcon.click(),
  ]);
  await sleep(800);

  const assignmentsTab = page.locator('a, button, [role="tab"]', { hasText: /^\s*Assignments\s*$/i }).first();
  await assignmentsTab.waitFor({ state: 'visible', timeout: 15000 });
  await assignmentsTab.click();
  await page.waitForFunction(
    () => document.querySelectorAll('.segment-type-assignment').length > 0,
    null,
    { timeout: 20000 }
  );
  await sleep(500);

  return page.url();
}

async function getFirstAttemptHrefFromAssignmentsTab(page, assignmentNum) {
  const cards = page.locator('.segment-type-assignment');
  const count = await cards.count();
  if (count === 0) {
    throw new Error('No assignment cards found on Assignments tab.');
  }

  let card = page
    .locator('.segment-type-assignment', { hasText: new RegExp(`\\bAssignment\\s+${assignmentNum}\\b`, 'i') })
    .first();
  if ((await card.count()) === 0) {
    if (assignmentNum < 1 || assignmentNum > count) {
      throw new Error(`Assignment ${assignmentNum} out of range (found ${count} cards).`);
    }
    card = cards.nth(assignmentNum - 1);
  }

  await card.scrollIntoViewIfNeeded();
  const cardMeta = await card.evaluate((el) => ({
    id: el.id || '',
    clicked: /\bclicked\b/.test(el.className || ''),
  }));

  const findHrefForCard = async () =>
    await page.evaluate((cardId) => {
      const pickLink = (root) => {
        if (!root) return null;
        const link = Array.from(root.querySelectorAll('a[href*="/attempt/"]')).find((a) => {
          const h = a.getAttribute('href') || '';
          return !h.includes('attemptedQuestion');
        });
        return link ? link.getAttribute('href') : null;
      };

      // Testpad renders segment questions inside #question_<segmentCardId>
      if (cardId) {
        const segContainer = document.getElementById(`question_${cardId}`);
        const segHref = pickLink(segContainer);
        if (segHref) return segHref;
      }

      // Fallback: check visible links inside active containers or sibling
      const cardEl = cardId ? document.getElementById(cardId) : null;
      const sibHref = pickLink(cardEl?.nextElementSibling);
      if (sibHref) return sibHref;

      const visibleLink = Array.from(document.querySelectorAll('a[href*="/attempt/"]')).find((a) => {
        const h = a.getAttribute('href') || '';
        if (h.includes('attemptedQuestion')) return false;
        let cur = a;
        while (cur) {
          if (getComputedStyle(cur).display === 'none') return false;
          cur = cur.parentElement;
        }
        return true;
      });
      return visibleLink ? visibleLink.getAttribute('href') : null;
    }, cardMeta.id);

  if (cardMeta.clicked) {
    const existingHref = await findHrefForCard();
    if (existingHref) return existingHref;
  }

  await card.click();

  await page
    .waitForFunction(
      (cardId) => {
        const root = cardId ? document.getElementById(`question_${cardId}`) : document;
        if (!root) return false;
        return Array.from(root.querySelectorAll('a[href*="/attempt/"]')).some((a) => {
          const h = a.getAttribute('href') || '';
          return !h.includes('attemptedQuestion');
        });
      },
      cardMeta.id,
      { timeout: 15000 }
    )
    .catch(() => null);

  await sleep(300);
  const href = await findHrefForCard();
  if (!href) {
    throw new Error(`No question links found after expanding Assignment ${assignmentNum}.`);
  }
  return href;
}

async function openAssignmentSegment(page, assignmentNum, assignmentsTabUrl) {
  const targetName = `Assignment ${assignmentNum}`;
  const isTargetSegment = (segText) => new RegExp(`^\\s*Assignment\\s+${assignmentNum}\\b`, 'i').test(segText || '');

  const hasSegmentBar = await page.evaluate(() => !!document.querySelector('#segmentName'));
  if (hasSegmentBar) {
    let curSeg = await page.evaluate(() => (document.querySelector('#segmentName')?.innerText || '').trim());
    if (!isTargetSegment(curSeg)) {
      const curMatch = curSeg.match(/Assignment\s+(\d+)/i);
      const curNum = curMatch ? Number(curMatch[1]) : 1;
      const primarySel = curNum < assignmentNum ? '#nextSegment' : '#prevSegment';
      const fallbackSel = primarySel === '#nextSegment' ? '#prevSegment' : '#nextSegment';

      for (const btnSel of [primarySel, fallbackSel]) {
        for (let step = 0; step < 20; step++) {
          const clicked = await page.evaluate((sel) => {
            const el = document.querySelector(sel);
            if (!el) return false;
            el.click();
            return true;
          }, btnSel);
          if (!clicked) break;
          await sleep(600);
          curSeg = await page.evaluate(() => (document.querySelector('#segmentName')?.innerText || '').trim());
          if (isTargetSegment(curSeg)) break;
        }
        if (isTargetSegment(curSeg)) break;
      }
    }

    if (isTargetSegment(curSeg)) {
      await page.waitForFunction(
        () => document.querySelectorAll('.course-question a[href*="/attempt/"]').length > 0,
        null,
        { timeout: 20000 }
      );
      const firstHref = await page.evaluate(
        () => document.querySelector('.course-question a[href*="/attempt/"]')?.getAttribute('href') || null
      );
      if (firstHref) {
        const curPath = new URL(page.url()).pathname;
        if (curPath !== firstHref) {
          await page.goto(`${COURSE_BASE_URL}${firstHref}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
          await page.waitForFunction(
            (expectedNum) => {
              const seg = (document.querySelector('#segmentName')?.innerText || '').trim();
              const links = document.querySelectorAll('.course-question a[href*="/attempt/"]').length;
              return new RegExp(`^\\s*Assignment\\s+${expectedNum}\\b`, 'i').test(seg) && links > 0;
            },
            assignmentNum,
            { timeout: 30000 }
          );
        }
        return;
      }
    }
  }

  // Fallback: return to Learning Content -> Assignments tab and expand target assignment
  if (!assignmentsTabUrl) {
    throw new Error(`Could not navigate to ${targetName}.`);
  }
  await page.goto(assignmentsTabUrl, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await sleep(600);
  const assignmentsTab = page.locator('a, button, [role="tab"]', { hasText: /^\s*Assignments\s*$/i }).first();
  if ((await assignmentsTab.count()) > 0) {
    await assignmentsTab.click();
    await page.waitForFunction(
      () => document.querySelectorAll('.segment-type-assignment').length > 0,
      null,
      { timeout: 20000 }
    );
    await sleep(400);
  }
  const firstHref = await getFirstAttemptHrefFromAssignmentsTab(page, assignmentNum);
  await page.goto(`${COURSE_BASE_URL}${firstHref}`, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await page.waitForFunction(
    () => document.querySelectorAll('.course-question a[href*="/attempt/"]').length > 0,
    null,
    { timeout: 20000 }
  );
}

async function getAssignmentSidebarQuestions(page) {
  await page.waitForFunction(
    () => document.querySelectorAll('.course-question a[href*="/attempt/"]').length > 0,
    null,
    { timeout: 15000 }
  );
  return await page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
    return Array.from(document.querySelectorAll('.course-question')).map((el, idx) => {
      const href = el.querySelector('a[href*="/attempt/"]')?.getAttribute('href') || null;
      const questionId = href ? href.split('/').pop().split('?')[0] : null;
      return {
        num: idx + 1,
        id: el.id || null,
        questionId,
        href,
        text: clean(el.innerText),
        done: !!el.querySelector('[id^="questionCompleted"] img'),
        active: el.className.includes('currentSelectedOpenQues'),
      };
    });
  });
}

async function waitForCodingPageReady(page) {
  await page.waitForFunction(
    () => typeof editor === 'object' && typeof socket !== 'undefined',
    null,
    { timeout: 25000 }
  );
  await sleep(250);
}

async function inspectCurrentCodingQuestion(page) {
  const guard = await checkSecurityOrAuth(page);
  if (!guard.ok) return guard;

  return await page.evaluate(() => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
    const curRow = document.querySelector('.course-question.currentSelectedOpenQues');
    const nextLink = document.querySelector('a.next-question');
    const titleRaw = clean(document.title || '');
    const title = titleRaw.replace(/\s*\|\s*Chitkara\s*$/i, '').trim();
    return {
      ok: true,
      url: window.location.href,
      title,
      sectionTitle: clean(document.querySelector('#segmentName')?.innerText || ''),
      progressText: clean(document.querySelector('#progress-container')?.innerText || ''),
      sidebarDone: !!curRow?.querySelector('[id^="questionCompleted"] img'),
      nextHref: nextLink?.getAttribute('href') || null,
    };
  });
}

async function selectLanguageForSolution(page, preferredLanguage) {
  const res = await page.evaluate((targetLang) => {
    const sel = document.querySelector('#progLang');
    if (!sel) return { ok: false, reason: 'NO_PROGLANG_SELECT' };

    const opts = Array.from(sel.options).map((o) => ({
      value: o.value,
      text: (o.textContent || '').trim(),
    }));

    const javaOpt = opts.find((o) => /^java$/i.test(o.text) || o.value === '8');
    const cppOpt = opts.find((o) => /^c\+\+$/i.test(o.text) || o.value === '77');

    // Java first, C++ fallback (or respect saved solution language when specified)
    let chosen = null;
    if (targetLang === 'Java') {
      chosen = javaOpt || null;
    } else if (targetLang === 'C++') {
      chosen = cppOpt || null;
    } else {
      chosen = javaOpt || cppOpt;
    }

    if (!chosen) {
      return {
        ok: false,
        reason: targetLang ? `REQUESTED_LANG_UNAVAILABLE:${targetLang}` : 'NEITHER_JAVA_NOR_CPP',
        available: opts,
      };
    }

    const changed = sel.value !== chosen.value;
    if (changed) {
      sel.value = chosen.value;
      if (typeof $ !== 'undefined') {
        $('#progLang').val(chosen.value).trigger('change');
        if ($.fn && $.fn.selectpicker) {
          $('#progLang').selectpicker('refresh');
        }
      } else {
        sel.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }

    return {
      ok: true,
      changed,
      language: chosen.text,
      value: chosen.value,
      available: opts,
    };
  }, preferredLanguage || null);

  if (res.ok) {
    await sleep(res.changed ? 700 : 150);
  }
  return res;
}

async function setEditorCode(page, code) {
  return await page.evaluate((rawCode) => {
    if (typeof editor !== 'object' || !editor?.getDoc) {
      throw new Error('CodeMirror editor instance not found');
    }
    const norm = (s) =>
      String(s || '')
        .replace(/^\uFEFF/, '')
        .replace(/\r\n/g, '\n')
        .replace(/\r/g, '\n');
    const normalized = norm(rawCode);
    editor.getDoc().setValue(normalized);
    if (typeof editor.save === 'function') {
      editor.save();
    }
    const actual = norm(editor.getValue());
    return {
      ok: true,
      enteredLength: actual.length,
      expectedLength: normalized.length,
      matches: actual === normalized,
    };
  }, code);
}

async function submitAndInspectCoding(page) {
  await page.waitForFunction(
    () => typeof socket !== 'undefined' && socket && socket.connected,
    null,
    { timeout: 20000 }
  );

  const btn = page.locator('#executeProgram');
  await btn.waitFor({ state: 'visible', timeout: 10000 });
  await btn.click();

  // Wait briefly for Testpad to transition #executeProgram into running/disabled state
  await page
    .waitForFunction(() => {
      const b = document.querySelector('#executeProgram');
      const modal = document.querySelector('#alertMsgModal.show, .modal.show');
      if (modal && /session expired|login|captcha|verification/i.test(modal.innerText || '')) {
        return true;
      }
      return b && (b.disabled || (b.value && !/^(run|submit)$/i.test(b.value.trim())));
    }, null, { timeout: 3000 })
    .catch(() => null);

  await page.waitForFunction(() => {
    const b = document.querySelector('#executeProgram');
    const modal = document.querySelector('#alertMsgModal.show, .modal.show');
    if (modal && /session expired|login|captcha|verification/i.test(modal.innerText || '')) {
      return true;
    }
    return b && !b.disabled && (b.value === 'run' || b.value === 'Submit');
  }, null, { timeout: 60000 });

  const modalText = await page.evaluate(() => {
    const modal = document.querySelector('#alertMsgModal.show, .modal.show');
    return modal ? (modal.innerText || '').replace(/\s+/g, ' ').trim() : null;
  });
  if (modalText && /session expired|login|captcha|verification/i.test(modalText)) {
    throw new Error(`MODAL_STOP: ${modalText}`);
  }

  await sleep(600);

  // Poll #nav-attempts up to 5s for AJAX refresh after compile & run
  let attemptsText = '';
  const attTab = page.locator('#nav-attempts-tab');
  if ((await attTab.count()) > 0) {
    await attTab.click();
    for (let i = 0; i < 10; i++) {
      await sleep(500);
      attemptsText = await page.evaluate(() =>
        (document.querySelector('#nav-attempts')?.innerText || '').replace(/\s+/g, ' ').trim()
      );
      if (attemptsText && !/\bALL\s*\(0\)/i.test(attemptsText)) break;
      if (i === 4) {
        await page.locator('#nav-question-tab').click().catch(() => {});
        await sleep(200);
        await attTab.click().catch(() => {});
      }
    }
    await page.locator('#nav-question-tab').click().catch(() => {});
  }

  const state = await page.evaluate((attTxt) => {
    const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
    const consoleBox = document.querySelector(
      '#console-box, .console-container, #output, .output-container, #console, .console-body'
    );
    const curRow = document.querySelector('.course-question.currentSelectedOpenQues');
    const sidebarDone = !!curRow?.querySelector('[id^="questionCompleted"] img');

    return {
      isCompletedFlag: typeof isCompleted !== 'undefined' ? isCompleted : null,
      sidebarDone,
      progressText: clean(document.querySelector('#progress-container')?.innerText || ''),
      attemptsText: attTxt,
      consoleText: clean(consoleBox?.innerText || '').slice(0, 1000),
    };
  }, attemptsText);

  const att = state.attemptsText || '';
  const hasSuccessAttempt = /Successful\s*\([1-9]/i.test(att) || /\bsuccess\b/i.test(att);
  const hasFailedOnly =
    /Successful\s*\(0\)/i.test(att) &&
    (/Failed\s*\([1-9]/i.test(att) || /Compile error\s*\([1-9]/i.test(att));
  const passed = !hasFailedOnly && (hasSuccessAttempt || (state.sidebarDone && !att));

  return { ...state, passed };
}

async function moveToQuestion(page, targetHref) {
  const curPath = new URL(page.url()).pathname;
  if (curPath === targetHref) return;

  const nextHref = await page.evaluate(
    () => document.querySelector('a.next-question')?.getAttribute('href') || null
  );
  if (nextHref === targetHref) {
    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      page.locator('a.next-question').click(),
    ]);
  } else {
    await page.goto(`${COURSE_BASE_URL}${targetHref}`, {
      waitUntil: 'domcontentloaded',
      timeout: 45000,
    });
  }
  await waitForCodingPageReady(page);
}

module.exports = {
  COURSE_BASE_URL,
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
};
