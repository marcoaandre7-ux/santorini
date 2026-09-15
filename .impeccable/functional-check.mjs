import { createRequire } from 'node:module';

const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const { chromium } = require('playwright');

const browser = await chromium.launch({
  headless: true,
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
});
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });

await desktopPage.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await desktopPage.waitForTimeout(500);
const heroTravel = await desktopPage.locator('.hero').evaluate((node) => node.offsetHeight - innerHeight);
await desktopPage.evaluate((y) => scrollTo(0, y), heroTravel * 0.5);
const waveMotion = [];
for (const wait of [120, 360, 720, 1200]) {
  await desktopPage.waitForTimeout(wait);
  waveMotion.push(await desktopPage.locator('.hero-wave-video').evaluate((node) => ({
    currentTime: node.currentTime,
    duration: node.duration,
  })));
}
await desktopPage.locator('#galeria').scrollIntoViewIfNeeded();
await desktopPage.locator('.gallery-slider').fill('50');
const desktopGallery = await desktopPage.locator('.gallery-viewport').evaluate((node) => {
  return { after: node.scrollLeft, clientWidth: node.clientWidth, scrollWidth: node.scrollWidth };
});

await page.addInitScript(() => {
  window.open = (url) => {
    window.__santoriniOpenedUrl = url;
    return null;
  };
});

await page.goto('http://127.0.0.1:4173', { waitUntil: 'networkidle' });
await page.waitForTimeout(3000);

await page.locator('#galeria').scrollIntoViewIfNeeded();
const gallery = await page.locator('.gallery-viewport').evaluate((node) => {
  const before = node.scrollLeft;
  node.scrollLeft = Math.min(240, node.scrollWidth - node.clientWidth);
  return {
    before,
    after: node.scrollLeft,
    clientWidth: node.clientWidth,
    scrollWidth: node.scrollWidth,
  };
});

await page.getByRole('button', { name: 'Abrir menu' }).click();
const menuVisible = await page.locator('#mobile-navigation').evaluate((node) => getComputedStyle(node).visibility === 'visible');
await page.getByRole('button', { name: 'Fechar menu' }).click();

await page.locator('#orcamento').scrollIntoViewIfNeeded();
await page.getByRole('button', { name: 'Abrir conversa no WhatsApp' }).click();
const validation = {
  errorCount: await page.locator('.field-error').count(),
  focusedName: await page.evaluate(() => document.activeElement?.getAttribute('name')),
};

await page.getByLabel('CASAMENTO').check();
await page.getByLabel('Quantidade de pessoas').fill('120');
await page.getByLabel('Espaço de interesse').selectOption({ label: 'Santorini — à beira-mar' });
await page.getByLabel('Dia desejado').fill('2026-12-19');
await page.getByLabel('Horário aproximado').fill('18:30');
await page.getByLabel('Minha data pode ser flexível').check();
await page.getByLabel('Como podemos chamar você?').fill('Teste Santorini');
await page.getByLabel('O que não pode faltar?').fill('Cerimônia ao pôr do sol.');
await page.getByRole('button', { name: 'Abrir conversa no WhatsApp' }).click();

const openedUrl = await page.evaluate(() => window.__santoriniOpenedUrl || '');
const parsed = new URL(openedUrl);
const message = parsed.searchParams.get('text') || '';

await page.locator('#experiencias').scrollIntoViewIfNeeded();
await page.getByRole('button', { name: 'Aniversário' }).click();
const experienceImage = await page.locator('.experience-photo img').getAttribute('src');

console.log(JSON.stringify({
  menuVisible,
  waveMotion,
  desktopGallery,
  gallery,
  validation,
  whatsapp: {
    host: parsed.host,
    path: parsed.pathname,
    hasName: message.includes('Meu nome: Teste Santorini'),
    hasEvent: message.includes('Tipo de evento: Casamento'),
    hasGuests: message.includes('Quantidade estimada de convidados: 120'),
    hasDate: message.includes('19/12/2026 (data flexível)'),
    hasTime: message.includes('Horário aproximado: 18:30'),
    hasNotes: message.includes('Cerimônia ao pôr do sol.'),
  },
  experienceImage,
}, null, 2));

await browser.close();
