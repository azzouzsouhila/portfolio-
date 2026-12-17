import { chromium } from 'playwright-core';
import fs from 'node:fs';
const b = await chromium.launch({ channel: 'chrome' });
const mob = { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true };
async function run(nom, fn) { fs.mkdirSync(`captures-brutes/${nom}`, { recursive: true }); const ctx = await b.newContext(mob); const p = await ctx.newPage(); try { await fn(p, (n) => p.screenshot({ path: `captures-brutes/${nom}/${n}.png` })); console.log(nom, 'ok'); } catch (e) { console.log(nom, 'ERR', e.message); await p.screenshot({ path: `captures-brutes/${nom}/erreur.png` }); } await ctx.close(); }
await Promise.all([
  run('megusta', async (p, s) => {
    await p.goto('https://megusta-menu.pages.dev', { waitUntil: 'networkidle' }); await p.waitForTimeout(4000);
    await p.getByText('Voir le menu').first().click(); await p.waitForTimeout(3000); await s('menu-0');
    for (let i = 1; i <= 3; i++) { await p.mouse.wheel(0, 700); await p.waitForTimeout(1500); await s('menu-' + i); }
    await p.mouse.wheel(0, -1400); await p.waitForTimeout(1200);
    const carte = p.locator('article, [role=button]').filter({ has: p.locator('img') }).first(); await carte.click(); await p.waitForTimeout(2000); await s('fiche');
  }),
  run('sushithai', async (p, s) => {
    await p.goto('https://sushithai.vercel.app', { waitUntil: 'networkidle' }); await p.waitForTimeout(5000);
    await p.mouse.wheel(0, 900); await p.waitForTimeout(1500);
    await p.getByText('Chicken Rolls').first().click(); await p.waitForTimeout(2000); await s('fiche');
  }),
  run('novapasta', async (p, s) => {
    await p.goto('https://menu-novapasta.pages.dev/composer?nouveau=1&intro=0', { waitUntil: 'networkidle' }); await p.waitForTimeout(3500); await s('composer-0');
    await p.goto('https://menu-novapasta.pages.dev/signatures?intro=0', { waitUntil: 'networkidle' }); await p.waitForTimeout(3500); await s('signatures');
  }),
]);
await b.close();
