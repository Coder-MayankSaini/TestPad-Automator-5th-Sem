const { chromium } = require('playwright');
const { browserOptions } = require('./config');

const CDP_PORT = Number(process.env.CDP_PORT || 9222);
const TARGET_URL = process.argv[2] || 'https://login.testpad.chitkara.edu.in/login';

async function main() {
  // Ephemeral browser launch (no stored passwords, cookies, or session tokens on disk)
  const browser = await chromium.launch({
    ...browserOptions,
    headless: false,
    args: [
      ...(browserOptions.args || []),
      `--remote-debugging-port=${CDP_PORT}`,
    ],
  });

  const context = await browser.newContext({ viewport: null });
  const page = await context.newPage();

  console.log(`Visible Chromium launched with CDP on http://127.0.0.1:${CDP_PORT}`);
  console.log(`Navigating to ${TARGET_URL}...`);

  await page.goto(TARGET_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  console.log('PAGE_READY:', JSON.stringify({
    url: page.url(),
    title: await page.title(),
  }));
  console.log('Waiting for manual user interaction. Press Ctrl+C or close browser to exit.');

  browser.on('disconnected', () => {
    console.log('Browser closed. Exiting session launcher.');
    process.exit(0);
  });

  // Keep process alive while browser stays open
  setInterval(() => {}, 60000);
}

main().catch((err) => {
  console.error('Failed to launch visible session:', err);
  process.exit(1);
});
