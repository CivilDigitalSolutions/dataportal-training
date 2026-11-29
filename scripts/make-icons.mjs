// Renders the PNG app icons from public/icons/icon.svg using the pre-installed Chromium.
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright'); // pre-installed globally, not a project dependency
import { readFileSync } from 'node:fs';

const svg = readFileSync('public/icons/icon.svg', 'utf8');
const jobs = [
  { file: 'icon-192.png', size: 192, pad: 0 },
  { file: 'icon-512.png', size: 512, pad: 0 },
  { file: 'apple-touch-icon.png', size: 180, pad: 0, square: true },
  { file: 'icon-maskable-512.png', size: 512, pad: 0.12, square: true },
];
const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 1 });
for (const j of jobs) {
  const inner = Math.round(j.size * (1 - j.pad * 2));
  const art = j.square ? svg.replace('rx="112"', 'rx="0"') : svg;
  await page.setViewportSize({ width: j.size, height: j.size });
  await page.setContent(
    `<body style="margin:0;display:grid;place-items:center;width:${j.size}px;height:${j.size}px;background:${j.square ? '#12305a' : 'transparent'}">
       <div style="width:${inner}px;height:${inner}px">${art.replace('<svg ', `<svg width="${inner}" height="${inner}" `)}</div></body>`,
  );
  await page.screenshot({ path: `public/icons/${j.file}`, omitBackground: !j.square });
  console.log('wrote', j.file);
}
await browser.close();
