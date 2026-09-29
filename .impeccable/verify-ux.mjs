import { createRequire } from 'node:module';
const require = createRequire('C:/Users/Adriano2/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright/package.json');
const {chromium}=require('playwright');
const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});
const base=process.env.BASE_URL || 'http://127.0.0.1:4173';
const check=(value,label)=>{if(!value)throw Error(label);console.log('PASS '+label);};
for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:844}});
 for(const route of ['santorini','quintal']){
  await page.goto(`${base}/${route}`);
  await page.waitForFunction(()=>document.querySelector('video').currentTime>0.3);
  check(await page.evaluate(()=>scrollY===0),'autoplay without scroll '+route+' '+width);
  await page.getByRole('button',{name:'Pular apresentação'}).click();
  await page.waitForSelector('.presentation-complete');
  check(await page.locator('.hero').evaluate(el=>el.offsetHeight<innerHeight*1.2),'single viewport hero');
  await page.screenshot({path:`.impeccable/review/ux-${route}-${width}.png`});
  await page.goto(`${base}/${route}#orcamento`);
  await page.waitForTimeout(350);
  check(await page.locator('#orcamento').evaluate(el=>Math.abs(el.getBoundingClientRect().top)<150),'direct budget anchor');
  await page.locator('[name="eventType"]').first().check();
  await page.locator('#guests').fill('120');
  await page.getByRole('button',{name:'Continuar para os detalhes'}).click();
  check((await page.locator('#space').inputValue()).includes(route==='quintal'?'Quintal':'beira-mar'),'route venue default');
  await page.locator('#name').fill('Cliente de teste');
  await page.evaluate(()=>{window.open=()=>null;});
  await page.getByRole('button',{name:'Abrir conversa no WhatsApp'}).click();
  const url=await page.locator('.budget-fallback a').getAttribute('href');
  check(decodeURIComponent(url).includes('Data desejada: a definir'),'optional date and fallback');
  await page.screenshot({path:`.impeccable/review/ux-form-${route}-${width}.png`});
  await page.reload();
  check(await page.locator('#guests').inputValue()==='120','draft restored');
  check(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'no horizontal overflow');
  if(width===390){
   await page.getByRole('button',{name:'Abrir menu',exact:true}).click();
   await page.keyboard.press('Escape');
   check(await page.getByRole('button',{name:'Abrir menu',exact:true}).getAttribute('aria-expanded')==='false','Escape closes menu');
  }
 }
 await page.close();
}
const reduced=await browser.newPage({reducedMotion:'reduce'});
await reduced.goto(`${base}/quintal`);
await reduced.waitForSelector('.presentation-complete');
check(await reduced.locator('video').evaluate(v=>v.paused),'reduced motion skips playback');
await browser.close();
