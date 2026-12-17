import { projets, categories } from '../data/projets';
const base = 'https://souhila-azzouz.pages.dev';
export function GET() {
  const cats = categories.filter((c) => projets.some((p) => p.categorie === c.id));
  const urls = ['/', '/a-propos/', '/contact/', ...cats.map((c) => `/categories/${c.id}/`), ...projets.map((p) => `/projets/${p.slug}/`)];
  const corps = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${base}${u}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(corps, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
