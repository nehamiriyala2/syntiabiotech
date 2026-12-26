// Draws the placeholder pack images: one per product in content/products.json.
// Run `node scripts/make-packs.mjs` after adding a product. To use a real photo,
// point that product's "image" in products.json at it instead.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const products = JSON.parse(readFileSync(new URL('../content/products.json', import.meta.url)));
const OUT = new URL('../public/images/products/', import.meta.url);
mkdirSync(OUT, { recursive: true });

const WINE = '#641c28';
const GOLD = '#c7a34a';
// one accent per category, all mixed from the site palette
const ACCENT = { kitchen: '#641c28', floor: '#8a6d24', fabric: '#8c3a49', washroom: '#2f4a40', glass: '#52625c', personal: '#a0586a', produce: '#5f6b2f' };

const rect = (x, y, w, h, r, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" ${extra}/>`;
const path = (d, fill, extra = '') => `<path d="${d}" fill="${fill}" ${extra}/>`;
const shine = (x, y, h) => rect(x, y, 10, h, 5, '#fff', 'opacity=".28"');

// each format: the pack shape, then where its label sits [centre x, top y, width]
const SHAPES = {
  spray: (a) => [path('M172 96h56v34h-56z', GOLD) + path('M150 58h96a10 10 0 0 1 10 10v20a8 8 0 0 1-8 8h-84l-14-12z', WINE) + path('M150 66h-28v12h28z', WINE) + path('M168 96q-6 30-30 40l12 10q28-14 34-50z', WINE) + path('M168 128h64c4 26 34 36 34 74v150a20 20 0 0 1-20 20h-92a20 20 0 0 1-20-20V202c0-38 30-48 34-74z', a) + shine(146, 210, 140), [200, 222, 112]],
  flip: (a) => [rect(174, 62, 52, 34, 8, GOLD) + rect(182, 94, 36, 26, 3, WINE) + path('M170 118h60c10 30 36 40 36 84v148a22 22 0 0 1-22 22h-88a22 22 0 0 1-22-22V202c0-44 26-54 36-84z', a) + shine(148, 212, 136), [200, 222, 112]],
  pump: (a) => [path('M192 52h46a7 7 0 0 1 0 14h-28v26h-18z', WINE) + rect(176, 90, 50, 22, 5, GOLD) + rect(186, 110, 30, 20, 3, WINE) + rect(134, 128, 132, 244, 34, a) + shine(148, 168, 164), [200, 212, 112]],
  jug: (a) => [rect(212, 72, 46, 40, 8, GOLD) + path(`M118 152q0-34 36-40h40q16 0 20-12h54v24q14 6 14 30v196a22 22 0 0 1-22 22H140a22 22 0 0 1-22-22z`, a) + path('M148 134h56a12 12 0 0 1 0 30h-56a12 12 0 0 1 0-30z', '#faf5e9') + shine(134, 190, 150), [200, 210, 136]],
  neck: (a) => [path('M214 66l46-14 12 34-44 18z', WINE) + path('M190 140q4-50 40-66l22 38q-22 8-22 34z', a) + path('M150 132h92c12 20 20 34 20 60v158a22 22 0 0 1-22 22h-88a22 22 0 0 1-22-22V192c0-26 8-40 20-60z', a) + shine(146, 200, 148), [196, 214, 112]],
  pouch: (a) => [path('M118 96h164l14 260a18 18 0 0 1-18 18H122a18 18 0 0 1-18-18z', a) + rect(118, 82, 164, 22, 4, GOLD) + `<circle cx="200" cy="328" r="24" fill="#faf5e9"/><path d="M178 328q22-20 44 0q-22 20-44 0" fill="${GOLD}"/>` + shine(130, 124, 180), [200, 162, 130]],
  tub: (a) => [rect(106, 132, 188, 34, 12, GOLD) + path('M114 166h172l-12 188a20 20 0 0 1-20 20H146a20 20 0 0 1-20-20z', a) + `<circle cx="176" cy="122" r="20" fill="#faf5e9" stroke="${a}" stroke-width="4"/><circle cx="220" cy="116" r="24" fill="#faf5e9" stroke="${GOLD}" stroke-width="4"/>` + shine(136, 190, 150), [200, 208, 128]],
  jar: (a) => [rect(114, 178, 172, 58, 12, GOLD) + rect(120, 190, 160, 8, 4, '#fff', 'opacity=".35"') + rect(102, 232, 196, 130, 30, a) + shine(118, 252, 88), [200, 248, 132]],
  perfume: (a) => [rect(170, 86, 60, 52, 8, GOLD) + rect(184, 138, 32, 28, 2, WINE) + rect(122, 164, 156, 200, 22, a, 'opacity=".9"') + rect(122, 330, 156, 34, 16, '#000', 'opacity=".14"') + shine(138, 186, 130), [200, 210, 116]],
  can: (a) => [rect(178, 76, 52, 24, 6, GOLD) + path('M112 124q0-26 28-26h34v-4h62v4h24q28 0 28 26v228a22 22 0 0 1-22 22H134a22 22 0 0 1-22-22z', a) + rect(112, 150, 176, 8, 2, '#000', 'opacity=".12"') + rect(112, 332, 176, 8, 2, '#000', 'opacity=".12"') + shine(128, 172, 150), [200, 192, 142]],
};

const esc = (s) => s.replace(/&/g, '&amp;');
for (const p of products) {
  const accent = ACCENT[p.category];
  const [pack, [cx, y, w]] = SHAPES[p.format](accent);
  const size = Math.min(22, Math.floor((w - 14) / (p.name.length * 0.58)));
  const words = p.type.split(' – ')[0].split(' ');
  const lines = words.reduce((all, word) => (all.length && (all.at(-1) + ' ' + word).length <= Math.floor(w / 6.9) ? [...all.slice(0, -1), `${all.at(-1)} ${word}`] : [...all, word]), []);
  const label = rect(cx - w / 2, y, w, 104, 10, '#faf5e9')
    + rect(cx - 18, y + 12, 36, 3, 1.5, GOLD)
    + `<text x="${cx}" y="${y + 42}" text-anchor="middle" font-size="${size}" font-weight="800" fill="${WINE}">${esc(p.name)}</text>`
    + lines.map((l, i) => `<text x="${cx}" y="${y + 64 + i * 15}" text-anchor="middle" font-size="12" fill="#17231f">${esc(l)}</text>`).join('');
  writeFileSync(new URL(`${p.slug}.svg`, OUT),
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 420" font-family="'Segoe UI', Arial, sans-serif"><rect width="400" height="420" fill="#faf5e9"/><circle cx="200" cy="200" r="158" fill="${accent}" opacity=".08"/><ellipse cx="200" cy="378" rx="112" ry="10" fill="#17231f" opacity=".14"/>${pack}${label}</svg>`);
}
console.log(`${products.length} pack images written`);
