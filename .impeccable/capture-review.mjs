import { createRequire } from 'node:module';

const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});

const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
await page.screenshot({ path: '.impeccable/review/desktop.png' });

const desktopHeroTravel = await page.locator('.hero').evaluate((node) => node.offsetHeight - innerHeight);
for (const [name, progress] of [['wave-25', 0.25], ['wave-50', 0.5], ['wave-80', 0.8], ['wave-100', 1]]) {
  await page.evaluate((y) => scrollTo(0, y), desktopHeroTravel * progress);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `.impeccable/review/desktop-${name}.png` });
}

await page.setViewportSize({ width: 1536, height: 1024 });
await page.waitForTimeout(350);
await page.screenshot({ path: '.impeccable/review/hero-repro.png' });

await page.setViewportSize({ width: 1440, height: 900 });
await page.waitForTimeout(350);

await page.locator('#espacos').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/desktop-spaces.png' });

await page.locator('#galeria').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/desktop-gallery.png' });

await page.locator('#orcamento').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/desktop-form.png' });

await page.setViewportSize({ width: 390, height: 844 });
await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);
await page.screenshot({ path: '.impeccable/review/mobile.png' });

const mobileHeroTravel = await page.locator('.hero').evaluate((node) => node.offsetHeight - innerHeight);
for (const [name, progress] of [['wave-25', 0.25], ['wave-50', 0.5], ['wave-80', 0.8], ['wave-100', 1]]) {
  await page.evaluate((y) => scrollTo(0, y), mobileHeroTravel * progress);
  await page.waitForTimeout(350);
  await page.screenshot({ path: `.impeccable/review/mobile-${name}.png` });
}

await page.locator('#espacos').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/mobile-spaces.png' });

await page.locator('#galeria').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/mobile-gallery.png' });

await page.locator('#orcamento').scrollIntoViewIfNeeded();
await page.waitForTimeout(800);
await page.screenshot({ path: '.impeccable/review/mobile-form.png' });

await browser.close();
