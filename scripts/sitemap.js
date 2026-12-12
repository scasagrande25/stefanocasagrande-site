// Regenerates sitemap.xml from the HTML pages in the site root.
// Runs as the Netlify build command (see netlify.toml) so the sitemap always matches the deployed pages.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DOMAIN = 'https://stefanocasagrande.com';
const today = new Date().toISOString().slice(0, 10);

const pages = [
  { en: '/', it: '/it/', file: 'index.html' },
  { en: null, it: '/it/', file: 'it/index.html' },
];

const entries = [];
for (const p of pages) {
  if (!fs.existsSync(path.join(ROOT, p.file))) continue;
  const loc = p.en || p.it;
  const alt = fs.existsSync(path.join(ROOT, 'index.html')) && fs.existsSync(path.join(ROOT, 'it/index.html'))
    ? `\n    <xhtml:link rel="alternate" hreflang="en" href="${DOMAIN}/"/>\n    <xhtml:link rel="alternate" hreflang="it" href="${DOMAIN}/it/"/>`
    : '';
  entries.push(`  <url>\n    <loc>${DOMAIN}${loc}</loc>${alt}\n    <lastmod>${today}</lastmod>\n  </url>`);
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
console.log(`sitemap.xml: ${entries.length} page(s)`);
