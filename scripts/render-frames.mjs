// Re-renders the hero stills and the phone frame sequence from the live 3D scene.
// Run after changing Scene.tsx or timeline.ts:  npm run build && npm run frames && npm run build
// Needs Google Chrome installed (set CHROME_PATH if it is somewhere unusual).
import { createServer } from 'node:http';
import { mkdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import puppeteer from 'puppeteer-core';

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  if (p.endsWith('/')) p += 'index.html';
  try {
    const body = await readFile(join('out', p));
    res.writeHead(200, { 'content-type': TYPES[extname(p)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
});
await new Promise((ok) => server.listen(0, ok));

const browser = await puppeteer.launch({
  executablePath: process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist'],
});
const wait = (ms) => new Promise((ok) => setTimeout(ok, ms));

async function open(width, height, deviceScaleFactor, hide) {
  const page = await browser.newPage();
  await page.setViewport({ width, height, deviceScaleFactor });
  await page.goto(`http://localhost:${server.address().port}/?still=0`, { waitUntil: 'networkidle0' });
  await page.addStyleTag({ content: `${hide}{display:none!important}` });
  await wait(3000);
  return page;
}
async function shot(page, p, file, type = 'webp', quality = 84) {
  await page.evaluate((v) => window.__film(v), p);
  await wait(250);
  await page.screenshot({ path: file, type, quality });
}

await mkdir('public/hero/seq', { recursive: true });

const wide = await open(1200, 900, 1, 'header');
const stills = [0.04, 0.27, 0.43, 0.63, 0.78, 1];
for (const [i, p] of stills.entries()) await shot(wide, p, `public/hero/frame-${i + 1}.webp`);
await wide.setViewport({ width: 1200, height: 630 });
await wait(1000);
await shot(wide, 1, 'public/hero/og.jpg', 'jpeg');

const tall = await open(540, 960, 4 / 3, 'header,[data-logo]');
for (let i = 0; i < 120; i++) await shot(tall, i / 119, `public/hero/seq/${String(i).padStart(3, '0')}.webp`, 'webp', 68);

await browser.close();
server.close();
console.log('Frames written to public/hero');
