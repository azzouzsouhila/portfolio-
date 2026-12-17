import { chromium } from 'playwright-core';
import fs from 'node:fs';
const [, , nom, url, mode = 'mobile', attente = '6000', defile = '0'] = process.argv;
const OUT = `captures-brutes/${nom}`; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const vp = mode === 'mobile' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 };
const p = await b.newPage(vp);
await p.goto(url, { waitUntil: 'networkidle', timeout: 90000 }).catch(e => console.log('goto', e.message));
await p.addStyleTag({ content: 'nextjs-portal{display:none!important}' }).catch(()=>{}); await p.waitForTimeout(+attente);
await p.screenshot({ path: `${OUT}/${mode}-0.png` });
const pas = mode === 'mobile' ? 760 : 820;
for (let i = 1; i <= +defile; i++) { await p.mouse.wheel(0, pas); await p.waitForTimeout(1600); await p.screenshot({ path: `${OUT}/${mode}-${i}.png` }); }
console.log(nom, mode, 'ok');
await b.close();
