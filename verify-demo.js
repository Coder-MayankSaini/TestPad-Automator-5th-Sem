const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { browserOptions, contextOptions, paths } = require('./config');

async function runDemoVerification() {
  fs.mkdirSync(paths.artifactsDir, { recursive: true });

  const browser = await chromium.launch({
    ...browserOptions,
    headless: false,
  });

  const context = await browser.newContext(contextOptions);
  const page = await context.newPage();

  const results = {
    visibleBrowser: true,
    navigation: false,
    pageLoadDetection: false,
    domInspection: false,
    formFilling: false,
    radioSelection: false,
    buttonClicking: false,
    screenshots: [],
  };

  try {
    // 1. Test public demo form page (httpbin forms/post)
    await page.goto('https://httpbin.org/forms/post', { waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForSelector('form', { state: 'visible', timeout: 15000 });
    results.navigation = true;
    results.pageLoadDetection = true;

    // 2. DOM inspection
    const formTitle = await page.title();
    const radioCount = await page.locator('input[type="radio"]').count();
    const inputCount = await page.locator('input').count();
    results.domInspection = radioCount >= 3 && inputCount >= 4;

    // 3. Form filling
    await page.locator('input[name="custname"]').fill('Test Automation User');
    await page.locator('input[name="custtel"]').fill('555-0199');
    await page.locator('input[name="custemail"]').fill('test@example.com');
    await page.locator('textarea[name="comments"]').fill('Playwright visible verification run');
    const filledName = await page.locator('input[name="custname"]').inputValue();
    results.formFilling = filledName === 'Test Automation User';

    // 4. Radio button selection
    const mediumRadio = page.locator('input[type="radio"][value="medium"]');
    await mediumRadio.check();
    results.radioSelection = await mediumRadio.isChecked();

    const beforeShot = path.join(paths.artifactsDir, 'demo-form-filled.png');
    await page.screenshot({ path: beforeShot, fullPage: true });
    results.screenshots.push(beforeShot);

    // 5. Button clicking and post-submit page-load detection
    await Promise.all([
      page.waitForURL('**/post', { timeout: 20000 }),
      page.getByRole('button', { name: /submit order/i }).click(),
    ]);
    await page.waitForLoadState('networkidle', { timeout: 15000 });
    const bodyText = await page.locator('body').innerText();
    results.buttonClicking = bodyText.includes('"size": "medium"') && bodyText.includes('Test Automation User');

    const afterShot = path.join(paths.artifactsDir, 'demo-form-submitted.png');
    await page.screenshot({ path: afterShot, fullPage: true });
    results.screenshots.push(afterShot);

    console.log('DEMO_VERIFICATION_RESULTS:', JSON.stringify({
      formTitle,
      radioCount,
      inputCount,
      ...results,
    }, null, 2));

    const allPassed =
      results.visibleBrowser &&
      results.navigation &&
      results.pageLoadDetection &&
      results.domInspection &&
      results.formFilling &&
      results.radioSelection &&
      results.buttonClicking &&
      results.screenshots.length === 2;

    if (!allPassed) {
      process.exitCode = 1;
    }
  } finally {
    await browser.close();
  }
}

runDemoVerification().catch((err) => {
  console.error('Demo verification failed:', err);
  process.exit(1);
});
