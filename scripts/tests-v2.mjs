import { chromium } from 'playwright-core';
const out = 'C:/Users/azzou/AppData/Local/Temp/claude/s/663620986775/scratchpad/v2/';
const B = process.env.BASE || 'http://localhost:4322';
const b = await chromium.launch({ channel: 'chrome' });
const ok = (c, m) => console.log(c ? 'OK  ' : 'FAIL', m);
const errs = [];
const mob = () => b.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
const pc = () => b.newPage({ viewport: { width: 1440, height: 900 } });
const suivre = (p) => p.on('pageerror', e => errs.push(p.url() + ' ' + e.message));

// 1. menu mobile sur chaque type de page
for (const depart of ['/', '/categories/menus/', '/projets/me-gusta/', '/a-propos/', '/contact/']) {
  for (const [texte, attendu] of [['Projets', '/'], ['À propos', '/a-propos/'], ['Contact', '/contact/'], ['Logiciel de gestion', '/categories/gestion/']]) {
    const p = await mob(); suivre(p);
    await p.goto(B + depart, { waitUntil: 'load' }); await p.waitForTimeout(400);
    await p.locator('[data-burger]').tap(); await p.waitForTimeout(500);
    await p.locator('#menu a').filter({ hasText: texte }).first().tap();
    await p.waitForLoadState('load'); await p.waitForTimeout(500);
    const u = new URL(p.url()).pathname;
    const ouvert = await p.evaluate(() => document.body.classList.contains('menu-ouvert'));
    ok(u === attendu && !ouvert, `menu mobile ${depart} → ${texte} : ${u}`);
    await p.close();
  }
}
// 2. en-tête ordinateur
for (const [texte, attendu] of [['À propos', '/a-propos/'], ['Contact', '/contact/'], ['Projets', '/']]) {
  const p = await pc(); suivre(p);
  await p.goto(B + '/projets/viaticus/', { waitUntil: 'load' });
  await p.locator('.liens a').filter({ hasText: texte }).click(); await p.waitForLoadState('load');
  ok(new URL(p.url()).pathname === attendu, `en-tête PC → ${texte}`);
  await p.close();
}
// 3. scène accueil : autoplay, molette, clic sur la carte
{
  const p = await pc(); suivre(p);
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  await p.mouse.move(5, 5);
  await p.waitForTimeout(5200);
  const c1 = await p.textContent('.compteur [data-compteur]');
  ok(c1 === '002', 'lecture automatique : ' + c1);
  const carteOk = await p.evaluate(() => !!document.querySelector('.diapo.actif .carte'));
  ok(carteOk, 'carte active toujours présente');
  await p.mouse.move(720, 300); await p.mouse.wheel(0, 120); await p.waitForTimeout(900);
  ok(await p.textContent('.compteur [data-compteur]') === '003', 'molette → 003');
  await p.screenshot({ path: out + 't-accueil.png' });
  await p.mouse.click(720, 450); await p.waitForLoadState('load'); await p.waitForTimeout(300);
  ok(new URL(p.url()).pathname === '/categories/ecommerce/', 'clic carte → ' + new URL(p.url()).pathname);
  await p.waitForTimeout(1500);
  await p.screenshot({ path: out + 't-cat.png' });
  await p.close();
}
// 4. scène mobile : glisser
{
  const p = await mob(); suivre(p);
  await p.goto(B + '/categories/menus/', { waitUntil: 'networkidle' });
  await p.locator('[data-suiv]').tap(); await p.waitForTimeout(900);
  ok(await p.textContent('.commandes [data-compteur]') === '002', 'bouton Suiv. mobile');
  await p.screenshot({ path: out + 't-cat-m.png' });
  await p.close();
}
// 5. projet : mur, visionneuse, infos
{
  const p = await pc(); suivre(p);
  await p.goto(B + '/projets/maliyanet/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await p.mouse.move(700, 450); await p.mouse.down(); await p.mouse.move(400, 300, { steps: 10 }); await p.mouse.up();
  await p.waitForTimeout(800);
  await p.mouse.click(720, 450); await p.waitForTimeout(600);
  ok(await p.evaluate(() => !document.querySelector('[data-visionneuse]').hidden), 'clic tuile → visionneuse');
  await p.screenshot({ path: out + 't-vis.png' });
  await p.keyboard.press('ArrowRight'); await p.waitForTimeout(300);
  await p.keyboard.press('Escape'); await p.waitForTimeout(300);
  ok(await p.evaluate(() => document.querySelector('[data-visionneuse]').hidden), 'Échap ferme');
  await p.click('[data-infos-ouvrir]'); await p.waitForTimeout(900);
  ok(await p.evaluate(() => document.body.classList.contains('infos-ouvertes')), 'infos ouvertes');
  await p.screenshot({ path: out + 't-infos.png' });
  await p.locator('.voisins a').last().click(); await p.waitForLoadState('load');
  ok(new URL(p.url()).pathname === '/projets/invitation/', 'projet suivant');
  await p.waitForTimeout(2500);
  await p.screenshot({ path: out + 't-tumeurs.png' });
  await p.close();
}
{
  const p = await mob(); suivre(p);
  await p.goto(B + '/projets/invitation/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await p.locator('[data-infos-ouvrir]').tap(); await p.waitForTimeout(900);
  await p.screenshot({ path: out + 't-infos-m.png' });
  await p.locator('[data-source]').nth(2).tap(); await p.waitForTimeout(700);
  await p.screenshot({ path: out + 't-vis-m.png' });
  ok(await p.evaluate(() => !document.querySelector('[data-visionneuse]').hidden), 'mobile : vignette → visionneuse');
  await p.close();
}
// 6. lumières
{
  const p = await pc(); suivre(p);
  await p.goto(B + '/', { waitUntil: 'networkidle' });
  await p.click('.reglages [data-lumieres-bouton]');
  await p.goto(B + '/a-propos/', { waitUntil: 'load' });
  ok(await p.evaluate(() => document.documentElement.dataset.lumieres) === 'on', 'lumières mémorisées');
  await p.goto(B + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1500);
  await p.screenshot({ path: out + 't-clair.png' });
  await p.goto(B + '/projets/sakura-sushi/', { waitUntil: 'networkidle' }); await p.waitForTimeout(2500);
  await p.screenshot({ path: out + 't-clair-projet.png' });
  await p.close();
}
console.log('erreurs JS', errs);
await b.close();
