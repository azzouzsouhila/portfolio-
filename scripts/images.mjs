// Convertit les captures brutes choisies en WebP (2 tailles) + écrit src/data/images.json (dimensions)
import sharp from 'sharp';
import fs from 'node:fs';
const C = 'captures-brutes';
// [projet, nom, fichier source, type (m = téléphone, d = ordinateur, g = graphique), recadrage {h} en px source]
const L = [
  ['me-gusta', 'accueil', `${C}/megusta/mobile-0.png`, 'm'], ['me-gusta', 'menu', `${C}/megusta/menu-0.png`, 'm'], ['me-gusta', 'pizzas', `${C}/megusta/menu-1.png`, 'm'], ['me-gusta', 'burgers', `${C}/megusta/menu-3.png`, 'm'],
  ['sushi-thai', 'accueil', `${C}/sushithai/mobile-0.png`, 'm'], ['sushi-thai', 'signatures', `${C}/sushithai/mobile-1.png`, 'm'], ['sushi-thai', 'starters', `${C}/sushithai/mobile-2.png`, 'm'], ['sushi-thai', 'california', `${C}/sushithai/mobile-3.png`, 'm'],
  ['sakura-sushi', 'accueil', `${C}/sakura/mobile-0.png`, 'm'], ['sakura-sushi', 'entrees', `${C}/sakura/mobile-1.png`, 'm'], ['sakura-sushi', 'salades', `${C}/sakura/mobile-2.png`, 'm'], ['sakura-sushi', 'sushi', `${C}/sakura/mobile-3.png`, 'm'],
  ['nova-pasta', 'accueil', `${C}/novapasta/mobile-0.png`, 'm'], ['nova-pasta', 'gestes', `${C}/novapasta/mobile-1.png`, 'm'], ['nova-pasta', 'composer', `${C}/novapasta/composer-0.png`, 'm'], ['nova-pasta', 'signatures', `${C}/novapasta/signatures.png`, 'm'], ['nova-pasta', 'sauces', `${C}/novapasta/mobile-3.png`, 'm'], ['nova-pasta', 'fin', `${C}/novapasta/mobile-4.png`, 'm'],
  ['superette-pos', 'tableau', `${C}/superette/tableau.png`, 'd'], ['superette-pos', 'caisse', `${C}/superette/caisse.png`, 'd', { h: 1080 }], ['superette-pos', 'produits', `${C}/superette/produits.png`, 'd'], ['superette-pos', 'rapports', `${C}/superette/rapports.png`, 'd'], ['superette-pos', 'alertes', `${C}/superette/alertes.png`, 'd', { h: 900 }], ['superette-pos', 'clients', `${C}/superette/clients.png`, 'd', { h: 900 }], ['superette-pos', 'achats', `${C}/superette/achats.png`, 'd', { h: 900 }],
  ['ninas-lingerie', 'accueil', `${C}/nina/mobile-0.png`, 'm'], ['ninas-lingerie', 'univers', `${C}/nina/mobile-1.png`, 'm'], ['ninas-lingerie', 'nouveautes', `${C}/nina/mobile-2.png`, 'm'], ['ninas-lingerie', 'bureau', `${C}/nina/desktop-0.png`, 'd'], ['ninas-lingerie', 'bureau-produits', `${C}/nina/desktop-2.png`, 'd'],
  ['maliyanet', 'connexion', `${C}/maliya/connexion.png`, 'd'], ['maliyanet', 'agent', `${C}/maliya/agent-tableau.png`, 'd'], ['maliyanet', 'etudiant', `${C}/maliya/etu-tableau.png`, 'd'], ['maliyanet', 'bourses', `${C}/maliya/agent-bourses.png`, 'd'], ['maliyanet', 'rapports', `${C}/maliya/agent-rapports.png`, 'd'], ['maliyanet', 'factures', `${C}/maliya/agent-factures.png`, 'd'], ['maliyanet', 'demande-bourse', `${C}/maliya/etu-bourse.png`, 'd'], ['maliyanet', 'inscriptions', `${C}/maliya/agent-inscriptions.png`, 'd'],
  ['tumeurs-sein', 'seuil', `${C}/tumeurs/fig-9.png`, 'g'], ['tumeurs-sein', 'roc', `${C}/tumeurs/fig-8.png`, 'g'], ['tumeurs-sein', 'comparaison', `${C}/tumeurs/fig-6.png`, 'g'], ['tumeurs-sein', 'confusion', `${C}/tumeurs/fig-10.png`, 'g'], ['tumeurs-sein', 'repartition', `${C}/tumeurs/fig-1.png`, 'g'], ['tumeurs-sein', 'coefficients', `${C}/tumeurs/fig-12.png`, 'g'], ['tumeurs-sein', 'correlation', `${C}/tumeurs/fig-3.png`, 'g'],
  ['invitation', 'fermee', `${C}/invitation/0-fermee.png`, 'm'], ['invitation', 'ouverture', `${C}/invitation/1-ouverture.png`, 'm'], ['invitation', 'ouverte', `${C}/invitation/2-ouverte.png`, 'm'], ['invitation', 'date', `${C}/invitation/3.png`, 'm'], ['invitation', 'lieu', `${C}/invitation/4.png`, 'm'], ['invitation', 'monogramme', `${C}/invitation/5.png`, 'm'],
  ['viaticus', 'accueil', `${C}/viaticus/desktop-0.png`, 'd'], ['viaticus', 'mobile', `${C}/viaticus/mobile-0.png`, 'm'], ['viaticus', 'destinations', `${C}/viaticus/desktop-1.png`, 'd'], ['viaticus', 'offres', `${C}/viaticus/desktop-2.png`, 'd'], ['viaticus', 'recherche', `${C}/viaticus/mobile-1.png`, 'm'], ['viaticus', 'services', `${C}/viaticus/desktop-3.png`, 'd'],
];
const tailles = { m: [400, 780], d: [960, 1800], g: [700, 1200] };
const out = {};
for (const [p, n, f, t, crop] of L) {
  fs.mkdirSync(`public/img/${p}`, { recursive: true });
  let base = sharp(f); const m = await base.metadata();
  const h = crop?.h ? Math.min(crop.h, m.height) : m.height;
  const buf = await sharp(f).extract({ left: 0, top: 0, width: m.width, height: h }).toBuffer();
  const ws = tailles[t].map(w => Math.min(w, m.width));
  for (const w of [...new Set(ws)]) await sharp(buf).resize({ width: w }).webp({ quality: t === 'g' ? 90 : 80 }).toFile(`public/img/${p}/${n}-${w}.webp`);
  out[`${p}/${n}`] = { w: m.width, h, tailles: [...new Set(ws)], type: t };
}
fs.mkdirSync('src/data', { recursive: true });
fs.writeFileSync('src/data/images.json', JSON.stringify(out, null, 1));
console.log(Object.keys(out).length, 'images');
