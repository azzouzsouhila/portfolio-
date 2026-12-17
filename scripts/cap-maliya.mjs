import { chromium } from 'playwright-core';
import fs from 'node:fs';
const OUT = 'captures-brutes/maliya'; fs.mkdirSync(OUT, { recursive: true });
const B = 'http://127.0.0.1:8766';
const b = await chromium.launch({ channel: 'chrome' });
async function session(user, pages) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
  const p = await ctx.newPage();
  await p.goto(B + '/login/'); await p.waitForTimeout(800);
  if (user === 'agent') await p.screenshot({ path: `${OUT}/connexion.png` });
  await p.fill('input[name=username]', user); await p.fill('input[name=password]', 'demo-portfolio-2026');
  await Promise.all([p.waitForNavigation(), p.press('input[name=password]', 'Enter')]);
  for (const [n, u] of pages) { await p.goto(B + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(1500); await p.screenshot({ path: `${OUT}/${n}.png` }); console.log(n, p.url()); }
  await ctx.close();
}
await session('agent', [['agent-tableau', '/'], ['agent-inscriptions', '/agent/inscriptions/'], ['agent-etudiants', '/agent/etudiants/'], ['agent-factures', '/agent/factures/'], ['agent-paiements', '/agent/paiements/'], ['agent-bourses', '/agent/bourses/'], ['agent-impayes', '/agent/impayes/'], ['agent-rapports', '/agent/rapports/'], ['agent-hebergements', '/agent/hebergements/']]);
await session('etu02', [['etu-tableau', '/'], ['etu-factures', '/factures/'], ['etu-bourse', '/bourse/'], ['etu-historique', '/historique/'], ['etu-hebergement', '/hebergement/']]);
await b.close();
