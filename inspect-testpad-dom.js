const { withActivePage } = require('./cdp-helper');

async function main() {
  const data = await withActivePage(async (page) => {
    return await page.evaluate(() => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();

      const tabs = Array.from(document.querySelectorAll('.nav-tabs a, .tab-content .tab-pane')).map((el) => ({
        tag: el.tagName,
        id: el.id,
        cls: el.className,
        text: clean(el.innerText).slice(0, 1200),
      }));

      const sidebarContainers = Array.from(
        document.querySelectorAll('[class*="left-side-bar"] > div, [class*="section"], .course-section-wrapper, .course-module')
      )
        .map((el) => ({
          tag: el.tagName,
          id: el.id || null,
          cls: el.className,
          text: clean(el.innerText).slice(0, 300),
        }))
        .slice(0, 30);

      // Find sidebar items and their completion status
      const sidebarItems = Array.from(document.querySelectorAll('.course-question-name')).map((el, idx) => {
        const a = el.querySelector('a');
        const row = el.closest('li, tr, div[class*="question"], .course-question-row') || el.parentElement;
        const icons = Array.from(row ? row.querySelectorAll('i, svg, span[class*="check"], span[class*="done"], span[class*="status"]') : []).map(
          (ic) => ic.className
        );
        return {
          idx,
          text: clean(el.innerText),
          href: a ? a.getAttribute('href') : null,
          rowCls: row ? row.className : '',
          icons,
        };
      });

      const qContainers = Array.from(
        document.querySelectorAll('#nav-home, #nav-question, #nav-attempts, .question-desc, .problem-statement, [id*="question"], .mcq-question')
      ).map((el) => ({
        tag: el.tagName,
        id: el.id,
        cls: el.className,
        text: clean(el.innerText).slice(0, 1200),
      }));

      const options = Array.from(document.querySelectorAll('.div-radio-btn-choose-answer')).map((div, idx) => {
        const input = div.querySelector('input');
        const p = div.querySelector('p');
        const resultDiv = div.querySelector('.dmr');
        return {
          idx,
          type: input?.type,
          name: input?.name,
          value: input?.value,
          checked: !!input?.checked,
          text: clean(p?.innerText || div.innerText),
          resultId: resultDiv?.id || null,
          resultDisplay: resultDiv?.style?.display || null,
          resultText: clean(resultDiv?.innerText || ''),
        };
      });

      const feedbackEls = Array.from(
        document.querySelectorAll('.dmr, #mcqResult, [id*="Result"], [id*="result"], [class*="feedback"], [class*="result"], .alert, .toast')
      ).map((el) => ({
        id: el.id || null,
        cls: el.className,
        visible: el.offsetParent !== null,
        text: clean(el.innerText).slice(0, 400),
      }));

      return {
        url: window.location.href,
        title: document.title,
        tabs,
        qContainers,
        options,
        feedbackEls,
        sidebarItemCount: sidebarItems.length,
        first5Items: sidebarItems.slice(0, 5),
        last5Items: sidebarItems.slice(-5),
        sidebarContainers: sidebarContainers.slice(0, 15),
      };
    });
  });

  console.log(JSON.stringify(data, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
