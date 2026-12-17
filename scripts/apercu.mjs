// Image d'aperçu (Open Graph) 1200x630 : capture du haut de l'accueil
import { chromium } from 'playwright-core';
import sharp from 'sharp';
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
await p.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: '.entete .centre,.entete nav,.hero-texte,.legende-tel{display:none!important} .hero{padding-top:96px!important}' });
await p.waitForTimeout(1500);
const buf = await p.screenshot();
await sharp(buf).jpeg({ quality: 86, mozjpeg: true }).toFile('public/apercu.jpg');
await b.close(); console.log('apercu ok');
