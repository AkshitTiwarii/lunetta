// Contact sheet for eyeballing frames: node tools/sheet.mjs <out.png> [family|ids,comma] [finish] [extra opts json]
import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { svg, list } from '../src/index.js';

const [out = '/tmp/sheet.png', pick = '', finish = 'real', extra = '{}'] = process.argv.slice(2);
const more = JSON.parse(extra);
const all = list();
const fam = all.filter((f) => f.family === pick).map((f) => f.id);
const ids = !pick ? all.map((f) => f.id) : fam.length ? fam : pick.split(',');
const demo = (w, h) => 'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5b"/><stop offset="1" stop-color="#5b6cff"/></linearGradient></defs><rect width="${w}" height="${h}" fill="url(#a)"/><rect x="${w * 0.08}" y="${h * 0.1}" width="${w * 0.5}" height="${h * 0.05}" rx="6" fill="#fff" fill-opacity=".9"/><rect x="${w * 0.08}" y="${h * 0.2}" width="${w * 0.84}" height="${h * 0.3}" rx="14" fill="#fff" fill-opacity=".35"/><rect x="${w * 0.08}" y="${h * 0.55}" width="${w * 0.84}" height="${h * 0.3}" rx="14" fill="#fff" fill-opacity=".2"/></svg>`).toString('base64');
const cols = Math.min(ids.length, +(more.cols || 6));
const cell = +(more.cell || 300), gap = 30;
const rows = Math.ceil(ids.length / cols);
let body = '';
ids.forEach((id, i) => {
  const s = svg(id, { finish, src: more.nosrc ? undefined : demo(400, 400), shadow: 'soft', ...more, uid: 'f' + i });
  const [, vw, vh] = s.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/).map(Number);
  const k = Math.min((cell - 20) / vw, (cell - 50) / vh);
  const x = gap + (i % cols) * (cell + gap) + (cell - vw * k) / 2;
  const y = gap + Math.floor(i / cols) * (cell + gap) + (cell - 30 - vh * k) / 2;
  body += `<g transform="translate(${x} ${y}) scale(${k})">${s.replace(/<svg[^>]*>/, '').replace('</svg>', '')}</g>`;
  body += `<text x="${gap + (i % cols) * (cell + gap) + cell / 2}" y="${gap + Math.floor(i / cols) * (cell + gap) + cell - 6}" font-family="Arial" font-size="15" text-anchor="middle" fill="#333">${id}</text>`;
});
const W = gap + cols * (cell + gap), H = gap + rows * (cell + gap);
const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="100%" height="100%" fill="${more.bg || '#e9ebef'}"/>${body}</svg>`;
writeFileSync(out, new Resvg(doc, { font: { loadSystemFonts: true } }).render().asPng());
console.log(out, ids.length);
