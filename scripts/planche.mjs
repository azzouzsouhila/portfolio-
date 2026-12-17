// node scripts/planche.mjs sortie.png largeurVignette fichier1 fichier2 ...
import sharp from 'sharp';
const [, , out, lw, ...files] = process.argv; const w = +lw;
const imgs = await Promise.all(files.map(async f => { const b = await sharp(f).resize({ width: w }).png().toBuffer(); const m = await sharp(b).metadata(); return { b, h: m.height }; }));
const cols = Math.min(files.length, Math.floor(1800 / (w + 10)) || 1); const rows = Math.ceil(files.length / cols);
const rh = []; for (let r = 0; r < rows; r++) rh.push(Math.max(...imgs.slice(r * cols, r * cols + cols).map(i => i.h)));
const H = rh.reduce((a, b) => a + b + 10, 10);
const comp = imgs.map((im, i) => ({ input: im.b, left: 10 + (i % cols) * (w + 10), top: 10 + rh.slice(0, Math.floor(i / cols)).reduce((a, b) => a + b + 10, 0) }));
await sharp({ create: { width: 10 + cols * (w + 10), height: H, channels: 3, background: '#888' } }).composite(comp).png().toFile(out);
