import { createRequire } from 'node:module';

const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');
const browser = await chromium.launch({ headless: true, executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe' });
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 } });
const videoUrl = 'http://127.0.0.1:4173/images/wave-to-paper.mp4';
await page.setContent(`<style>html,body{margin:0;background:#111}video{width:100vw;height:100vh;object-fit:contain}</style><video src="${videoUrl}" muted></video>`);
const video = page.locator('video');
await video.evaluate((node) => node.readyState >= 1 ? true : new Promise((resolve) => node.addEventListener('loadedmetadata', resolve, { once: true })));
const metadata = await video.evaluate((node) => ({ duration: node.duration, width: node.videoWidth, height: node.videoHeight }));
for (const [index, progress] of [0, 0.25, 0.5, 0.75, 0.98].entries()) {
  await video.evaluate((node, time) => {
    if (Math.abs(node.currentTime - time) < 0.02) return true;
    return new Promise((resolve) => {
      node.addEventListener('seeked', resolve, { once: true });
      node.currentTime = time;
    });
  }, metadata.duration * progress);
  await page.screenshot({ path: `.impeccable/review/wave-frame-${index + 1}.png` });
}
console.log(JSON.stringify(metadata));
await browser.close();
