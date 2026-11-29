const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { paths } = require('./config');

const CDP_URL = process.env.CDP_URL || 'http://127.0.0.1:9222';

async function withActivePage(fn) {
  const browser = await chromium.connectOverCDP(CDP_URL);
  try {
    const pages = browser.contexts().flatMap((c) => c.pages());
    if (pages.length === 0) {
      throw new Error('No open pages found in CDP Chromium session.');
    }
    const page = pages[pages.length - 1];
    await page.waitForLoadState('domcontentloaded', { timeout: 15000 }).catch(() => {});
    return await fn(page, browser);
  } finally {
    await browser.close();
  }
}

async function loginFromEnv() {
  const userId = process.env.TP_USER;
  const userPass = process.env.TP_PASS;
  delete process.env.TP_USER;
  delete process.env.TP_PASS;

  if (!userId || !userPass) {
    throw new Error('Missing TP_USER or TP_PASS environment variables.');
  }

  return withActivePage(async (page) => {
    if (!page.url().includes('/login')) {
      await page.goto('https://login.testpad.chitkara.edu.in/login', {
        waitUntil: 'domcontentloaded',
        timeout: 30000,
      });
    }

    await page.locator('#email').waitFor({ state: 'visible', timeout: 15000 });
    await page.locator('#email').fill(userId);
    await page.locator('#password').fill(userPass);

    await Promise.all([
      page.waitForNavigation({ waitUntil: 'domcontentloaded', timeout: 30000 }).catch(() => null),
      page.locator('#submit').click(),
    ]);

    await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
    await page.waitForTimeout(1500);

    fs.mkdirSync(paths.artifactsDir, { recursive: true });
    const shotPath = path.join(paths.artifactsDir, 'post-login.png');
    await page.screenshot({ path: shotPath, fullPage: true });

    const info = await page.evaluate(() => {
      const clean = (s) => (s || '').replace(/\s+/g, ' ').trim();
      return {
        url: window.location.href,
        title: document.title,
        textPreview: clean(document.body?.innerText || '').slice(0, 1500),
      };
    });

    return { ...info, screenshot: shotPath };
  });
}

if (require.main === module) {
  const cmd = process.argv[2];
  if (cmd === 'login') {
    loginFromEnv()
      .then((res) => console.log('LOGIN_RESULT:', JSON.stringify(res, null, 2)))
      .catch((err) => {
        console.error('Login failed:', err.message);
        process.exit(1);
      });
  } else {
    console.error('Usage: node cdp-helper.js login');
    process.exit(1);
  }
}

module.exports = { withActivePage, loginFromEnv };
