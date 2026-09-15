import { createRequire } from 'node:module';

const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const route of ['', 'santorini', 'quintal']) {
  const name = route || 'gateway';
  await page.goto(`http://127.0.0.1:4173/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(route ? 6200 : 500);
  await page.screenshot({ path: `.impeccable/review/${name}-desktop.png` });
  if (route === 'quintal') {
    const heroTravel = await page.locator('.hero').evaluate((element) => element.offsetHeight - window.innerHeight);
    for (const [name, progress] of [['start', 0], ['middle', 0.5], ['finish', 0.94]]) {
      await page.evaluate((y) => window.scrollTo(0, y), heroTravel * progress);
      await page.waitForTimeout(name === 'start' ? 300 : 3200);
      await page.screenshot({ path: `.impeccable/review/quintal-motion-${name}-desktop.png` });
    }
    await page.locator('#galeria').scrollIntoViewIfNeeded();
    await page.waitForTimeout(800);
    await page.screenshot({ path: '.impeccable/review/quintal-gallery-desktop.png' });
  }
}

await page.setViewportSize({ width: 390, height: 844 });
for (const route of ['', 'santorini', 'quintal']) {
  const name = route || 'gateway';
  await page.goto(`http://127.0.0.1:4173/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(route ? 6200 : 500);
  await page.screenshot({ path: `.impeccable/review/${name}-mobile.png` });
}

await browser.close();
