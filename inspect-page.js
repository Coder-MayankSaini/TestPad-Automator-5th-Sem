const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { paths } = require('./config');

const CDP_URL = process.env.CDP_URL || 'http://127.0.0.1:9222';
const SHOT_NAME = process.argv[2] || 'current-page.png';

async function inspect() {
  fs.mkdirSync(paths.artifactsDir, { recursive: true });
  const browser = await chromium.connectOverCDP(CDP_URL);

  try {
    const contexts = browser.contexts();
    const pages = contexts.flatMap((c) => c.pages());
    if (pages.length === 0) {
      throw new Error('No open pages found in connected Chromium session.');
    }

    const page = pages[pages.length - 1];
    await page.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => {});

    const snapshot = await page.evaluate(() => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      const visible = (el) => {
        const style = window.getComputedStyle(el);
        const rect = el.getBoundingClientRect();
        return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
      };

      const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4'))
        .filter(visible)
        .map((el) => ({ tag: el.tagName, text: clean(el.innerText).slice(0, 160) }));

      const buttons = Array.from(document.querySelectorAll('button, input[type="submit"], input[type="button"], [role="button"]'))
        .filter(visible)
        .map((el) => ({
          tag: el.tagName,
          id: el.id || null,
          name: el.getAttribute('name') || null,
          type: el.getAttribute('type') || null,
          className: clean(el.className).slice(0, 100),
          text: clean(el.innerText || el.value || el.getAttribute('aria-label')).slice(0, 100),
          disabled: !!el.disabled,
        }));

      const inputs = Array.from(document.querySelectorAll('input, textarea, select'))
        .filter(visible)
        .map((el) => ({
          tag: el.tagName,
          type: el.getAttribute('type') || null,
          id: el.id || null,
          name: el.getAttribute('name') || null,
          placeholder: el.getAttribute('placeholder') || null,
          checked: el.checked ?? null,
          ariaLabel: el.getAttribute('aria-label') || null,
        }));

      const links = Array.from(document.querySelectorAll('a'))
        .filter(visible)
        .slice(0, 80)
        .map((el) => ({
          text: clean(el.innerText).slice(0, 100),
          href: el.getAttribute('href') || null,
          className: clean(el.className).slice(0, 80),
        }));

      const frames = Array.from(document.querySelectorAll('iframe')).map((f) => ({
        id: f.id || null,
        name: f.name || null,
        src: f.getAttribute('src') || null,
      }));

      const bodyTextPreview = clean(document.body?.innerText || '').slice(0, 1500);

      return {
        url: window.location.href,
        title: document.title,
        headings,
        buttons,
        inputs,
        links,
        frames,
        bodyTextPreview,
      };
    });

    const shotPath = path.join(paths.artifactsDir, SHOT_NAME);
    await page.screenshot({ path: shotPath, fullPage: true });

    console.log('DOM_INSPECTION:', JSON.stringify({ ...snapshot, screenshot: shotPath }, null, 2));
  } finally {
    await browser.close();
  }
}

inspect().catch((err) => {
  console.error('DOM inspection failed:', err);
  process.exit(1);
});
