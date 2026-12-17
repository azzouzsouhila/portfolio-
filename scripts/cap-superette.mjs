import { chromium } from 'playwright-core';
import fs from 'node:fs';
const OUT = 'captures-brutes/superette'; fs.mkdirSync(OUT, { recursive: true });
const B = 'http://127.0.0.1:8765';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1.5 });
await p.goto(B + '/accounts/login/');
await p.screenshot({ path: `${OUT}/connexion.png` });
await p.fill('input[name=username]', 'admin'); await p.fill('input[name=password]', 'demo-portfolio-2026');
await Promise.all([p.waitForNavigation(), p.press('input[name=password]', 'Enter')]);
const shot = async (n, u, fn) => { await p.goto(B + u, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200); if (fn) await fn(); await p.screenshot({ path: `${OUT}/${n}.png` }); console.log(n); };
await shot('tableau', '/?periode=mois');
await shot('caisse', '/caisse/', async () => {
  for (const t of ['Huile de table 5 L', 'Pâtes spaghetti 500 g', 'Pâtes spaghetti 500 g', 'Lben 1 L', 'Café moulu 250 g', 'Eau minérale 1,5 L']) {
    await p.getByText(t, { exact: true }).first().click(); await p.waitForTimeout(350);
  }
  await p.waitForTimeout(800);
});
await shot('produits', '/produits/');
await shot('alertes', '/stock/alertes/');
await shot('achats', '/achats/');
await shot('clients', '/clients/');
await shot('rapports', '/rapports/');
const lien = await (async () => { await p.goto(B + '/rapports/'); return p.$$eval('a[href^="/rapports/"]', as => as.map(a => a.getAttribute('href')).filter(h => h.split('/').length > 3)); })();
console.log(lien);
if (lien[0]) await shot('rapport', lien[0]);
await b.close();
