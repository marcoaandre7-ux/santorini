import { createRequire } from 'node:module';

const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1024, height: 800 } });
const checks = [];
const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173';

await page.goto(`${baseUrl}/`);
checks.push(['gateway links', await page.locator('a[href="/santorini"], a[href="/quintal"]').count() === 2]);
checks.push(['gateway uses current quintal hero', (await page.locator('.gateway-garden').evaluate((element) => getComputedStyle(element).backgroundImage)).includes('quintal-hero.jpg')]);

await page.goto(`${baseUrl}/quintal`);
checks.push(['quintal title', (await page.title()).includes('Quintal')]);
checks.push(['cross-link', await page.locator('a[href="/santorini"]').count() > 0]);
checks.push(['leaf video', await page.locator('.hero-leaf-video').count() === 1]);
checks.push(['no layered hero photo', await page.locator('.hero-photo, .intro-photo').count() === 0]);
checks.push(['animation is the only hero media', await page.locator('.hero-leaf-video').evaluate((video) => Number(getComputedStyle(video).opacity) === 1)]);
checks.push(['instagram', await page.locator('a[href*="quintalsantorini"]').count() > 0]);
await page.waitForTimeout(1800);
checks.push(['intro remains until scroll', await page.locator('.intro').evaluate((element) => getComputedStyle(element).visibility === 'visible' && Number(getComputedStyle(element).opacity) > 0.95)]);

const heroTravel = await page.locator('.hero').evaluate((element) => element.offsetHeight - window.innerHeight);
await page.evaluate((y) => window.scrollTo(0, y), heroTravel * 0.06);
await page.waitForTimeout(250);
checks.push(['intro fades with scroll', await page.locator('.intro').evaluate((element) => {
  const opacity = Number(getComputedStyle(element).opacity);
  return opacity > 0.15 && opacity < 0.75;
})]);
checks.push(['video waits for intro chapter', await page.locator('.hero-leaf-video').evaluate((video) => !video.duration || video.currentTime / video.duration < 0.04)]);

await page.evaluate((y) => window.scrollTo(0, y), heroTravel * 0.15);
await page.waitForTimeout(250);
checks.push(['intro clears after its scroll chapter', await page.locator('.intro').evaluate((element) => getComputedStyle(element).visibility === 'hidden')]);

await page.locator('.hero').evaluate((element) => element.style.setProperty('--hero-media-progress', '1'));
const sealBox = await page.locator('.brand-seal').boundingBox();
const buttonBox = await page.locator('.hero .primary-button').boundingBox();
const boxesOverlap = sealBox && buttonBox
  ? !(sealBox.x + sealBox.width <= buttonBox.x || buttonBox.x + buttonBox.width <= sealBox.x || sealBox.y + sealBox.height <= buttonBox.y || buttonBox.y + buttonBox.height <= sealBox.y)
  : false;
checks.push(['seal clear of CTA', !boxesOverlap]);

await page.evaluate((y) => window.scrollTo(0, y), heroTravel * 0.78);
await page.waitForTimeout(5000);
checks.push(['video completes before hero exit', await page.locator('.hero-leaf-video').evaluate((video) => video.currentTime / video.duration) > 0.88]);
checks.push(['reading frame remains sticky', Math.abs(await page.locator('.hero-stage').evaluate((element) => element.getBoundingClientRect().top)) < 2]);

await page.goto(`${baseUrl}/santorini`);
checks.push(['sea wave video', await page.locator('.hero-wave-video').count() === 1]);
await page.waitForTimeout(6100);
await page.locator('#galeria').scrollIntoViewIfNeeded();
const gallery = page.locator('.gallery-viewport');
const galleryBox = await gallery.boundingBox();
if (galleryBox) {
  await page.mouse.move(galleryBox.x + galleryBox.width * 0.75, galleryBox.y + galleryBox.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(galleryBox.x + galleryBox.width * 0.25, galleryBox.y + galleryBox.height * 0.5, { steps: 12 });
  await page.mouse.up();
}
checks.push(['desktop pointer drag', await gallery.evaluate((element) => element.scrollLeft) > 20]);
await gallery.evaluate((element) => { element.scrollLeft = 0; });
if (galleryBox) {
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Input.synthesizeScrollGesture', {
    x: Math.round(galleryBox.x + galleryBox.width * 0.7),
    y: Math.round(galleryBox.y + galleryBox.height * 0.5),
    xDistance: -320,
    yDistance: 0,
    speed: 900,
    gestureSourceType: 'touch',
  });
  await page.waitForTimeout(500);
}
checks.push(['native touch swipe', await gallery.evaluate((element) => element.scrollLeft) > 20]);
await gallery.dispatchEvent('pointerdown', { pointerType: 'touch', pointerId: 19, clientX: 700, clientY: 500 });
checks.push(['touch left to native scrolling', !(await gallery.evaluate((element) => element.classList.contains('is-dragging'))) && (await gallery.evaluate((element) => getComputedStyle(element).touchAction)) === 'auto']);

for (const [name, passed] of checks) console.log(`${passed ? 'PASS' : 'FAIL'} ${name}`);
await browser.close();
if (checks.some(([, passed]) => !passed)) process.exit(1);
