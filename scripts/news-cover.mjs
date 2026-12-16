// Tạo ảnh bìa bài News (hero 1920x1080 + thumb 1200x630) theo style chung của web:
// nền be, thẻ sáng có bóng, 2 icon Lucide màu cam SBB, chữ "SBB" góc dưới phải.
//
// Cách dùng (cần sharp + lucide-static, cài tạm ở thư mục bất kỳ):
//   npm i --prefix /tmp/newscover sharp lucide-static
//   NODE_PATH=/tmp/newscover/node_modules node scripts/news-cover.mjs <slug-thu-muc-anh> <icon1> <icon2>
// Ví dụ: node scripts/news-cover.mjs j1-bep-khach-san chef-hat cooking-pot
// Ảnh ra: sites/sbb/public/images/<slug>/hero.webp + thumb.webp
import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
const require = createRequire(import.meta.url);
const sharp = require('sharp');
const iconDir = path.join(path.dirname(require.resolve('lucide-static/package.json')), 'icons');

const [slug, ...icons] = process.argv.slice(2);
if (!slug || icons.length === 0) { console.error('usage: news-cover.mjs <slug> <icon> [icon]'); process.exit(1); }

const ORANGE = '#E5510F';
function iconInner(name) {
  const svg = fs.readFileSync(path.join(iconDir, `${name}.svg`), 'utf8');
  return svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
}
const W = 1920, H = 1080;
const card = { x: 336, y: 108, w: 1248, h: 864 };
const size = 240, gap = 150;
const total = icons.length * size + (icons.length - 1) * gap;
let x0 = W / 2 - total / 2;
const iconSvgs = icons.map((n, i) => {
  const x = x0 + i * (size + gap), y = H / 2 - size / 2;
  return `<g transform="translate(${x} ${y}) scale(${size / 24})" fill="none" stroke="${ORANGE}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${iconInner(n)}</g>`;
}).join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cbb7a2"/><stop offset="1" stop-color="#e3d5c3"/></linearGradient>
  <linearGradient id="card" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6efe6"/><stop offset="1" stop-color="#ece2d4"/></linearGradient>
  <filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="28" stdDeviation="34" flood-color="#5a3a22" flood-opacity="0.35"/></filter>
</defs>
<rect width="${W}" height="${H}" fill="url(#bg)"/>
<rect y="908" width="${W}" height="${H - 908}" fill="#e2d5c4"/>
<rect x="${card.x}" y="${card.y}" width="${card.w}" height="${card.h}" rx="10" fill="url(#card)" filter="url(#sh)"/>
${iconSvgs}
<text x="${card.x + card.w - 50}" y="${card.y + card.h - 66}" text-anchor="end" font-family="Inter, Arial, sans-serif" font-weight="800" font-size="44" fill="#ffffff">SBB</text>
</svg>`;

const out = path.join(process.cwd(), 'sites/sbb/public/images', slug);
fs.mkdirSync(out, { recursive: true });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
await sharp(png).webp({ quality: 82 }).toFile(path.join(out, 'hero.webp'));
await sharp(png).resize(1200, 630, { fit: 'cover' }).webp({ quality: 82 }).toFile(path.join(out, 'thumb.webp'));
console.log('ok', out);
