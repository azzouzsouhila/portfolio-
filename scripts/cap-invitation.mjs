import { chromium } from 'playwright-core';
import fs from 'node:fs';
const OUT = 'captures-brutes/invitation'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await p.goto('file:///C:/Users/azzou/portfolio/demos-src/invitation/index.html', { waitUntil: 'networkidle' });
await p.waitForTimeout(3000); await p.screenshot({ path: `${OUT}/0-fermee.png` });
await p.mouse.click(195, 500); await p.waitForTimeout(1600); await p.screenshot({ path: `${OUT}/1-ouverture.png` });
await p.waitForTimeout(5000); await p.screenshot({ path: `${OUT}/2-ouverte.png` });
for (let i = 3; i <= 8; i++) { await p.mouse.wheel(0, 760); await p.waitForTimeout(1800); await p.screenshot({ path: `${OUT}/${i}.png` }); }
await b.close(); console.log('ok');
