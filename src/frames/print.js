// Paper and picture frames: instant photos, gallery frames, film, stamps and posters.
import { R, C, E, L, P, T, n } from '../shapes.js';
import { ratioOf } from '../ratio.js';

function instant(o = {}, wide = false) {
  const sw = wide ? 1040 : 800, sh = sw / ratioOf(o.ratio, wide ? 1.6 : 1);
  const m = 46, foot = wide ? 170 : 200, w = sw + m * 2, h = m + sh + foot;
  const parts = [R('paper', 0, 0, w, h, 8), R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 3), R('screen', m, m, sw, sh, 2)];
  if (o.caption) parts.push(T('textStrong', w / 2, m + sh + foot * 0.6, String(o.caption).slice(0, 34), { size: 50, anchor: 'middle', hand: true, weight: 400 }));
  return { w, h, radius: 8, glare: false, mm: wide ? 108 : 88, screen: { x: m, y: m, w: sw, h: sh, r: 2 }, parts };
}

function gallery(o = {}, thin = false) {
  const sw = 900, sh = sw / ratioOf(o.ratio, 4 / 5);
  const f = thin ? 16 : 50, mat = thin ? 0 : 96;
  const w = sw + (f + mat) * 2, h = sh + (f + mat) * 2;
  const parts = [R('wood', 0, 0, w, h, 3)];
  if (!thin) {
    parts.push(R('shade', f - 12, f - 12, w - (f - 12) * 2, h - (f - 12) * 2, 2));
    parts.push(R('mat', f, f, w - f * 2, h - f * 2, 0));
    parts.push(R('paperShade', f + mat - 5, f + mat - 5, sw + 10, sh + 10, 0));
  }
  parts.push(R('screen', f + mat, f + mat, sw, sh, 0));
  if (thin) parts.push(R('shade', f, f, sw, 10, 0, { over: true, only: ['real'] }));
  return { w, h, radius: 3, color: thin ? 'black' : 'walnut', mm: 500, screen: { x: f + mat, y: f + mat, w: sw, h: sh, r: 0 }, parts };
}

function film(o = {}) {
  const sw = 900, sh = sw / ratioOf(o.ratio, 3 / 2), side = 0, band = 92;
  const w = sw + 120, h = sh + band * 2;
  let d = R('x', 0, 0, w, h, 0).d;
  const hw = 44, hh = 34, count = Math.floor((w - 20) / 78);
  const start = (w - (count * 78 - (78 - hw))) / 2;
  for (let i = 0; i < count; i++) {
    for (const y of [(band - hh) / 2, h - band + (band - hh) / 2]) d += R('x', start + i * 78, y, hw, hh, 7).d;
  }
  const parts = [P('shellFlat', d, { evenodd: true }), R('screen', 60, band, sw, sh, 6)];
  void side;
  return { w, h, radius: 0, color: 'ink', glare: false, mm: 36, outline: R('x', 0, 0, w, h, 0).d, screen: { x: 60, y: band, w: sw, h: sh, r: 6 }, parts };
}

function perforated(w, h, r, pitch) {
  const nx = Math.round(w / pitch), ny = Math.round(h / pitch), px = w / nx, py = h / ny;
  let d = 'M0 0';
  for (let i = 0; i < nx; i++) d += `H${n((i + 0.5) * px - r)}A${r} ${r} 0 0 0 ${n((i + 0.5) * px + r)} 0`;
  d += `H${w}`;
  for (let i = 0; i < ny; i++) d += `V${n((i + 0.5) * py - r)}A${r} ${r} 0 0 0 ${w} ${n((i + 0.5) * py + r)}`;
  d += `V${h}`;
  for (let i = nx - 1; i >= 0; i--) d += `H${n((i + 0.5) * px + r)}A${r} ${r} 0 0 0 ${n((i + 0.5) * px - r)} ${h}`;
  d += 'H0';
  for (let i = ny - 1; i >= 0; i--) d += `V${n((i + 0.5) * py + r)}A${r} ${r} 0 0 0 0 ${n((i + 0.5) * py - r)}`;
  return `${d}Z`;
}

function stamp(o = {}) {
  const sw = 700, sh = sw / ratioOf(o.ratio, 4 / 5), m = 62;
  const w = sw + m * 2, h = sh + m * 2;
  const d = perforated(w, h, 13, 40);
  return { w, h, radius: 0, glare: false, mm: 30, outline: d, screen: { x: m, y: m, w: sw, h: sh, r: 0 }, parts: [P('paper', d), R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 0), R('screen', m, m, sw, sh, 0)] };
}

function slide() {
  const w = 1000, sw = 700, sh = 466, sx = 150, sy = 240;
  const parts = [R('shell', 0, 0, w, w, 46), R('shade', sx - 14, sy - 14, sw + 28, sh + 28, 12), R('screen', sx, sy, sw, sh, 6)];
  parts.push(R('groove', 150, 96, 330, 14, 7), R('groove', 150, 132, 200, 14, 7));
  parts.push(R('groove', 150, 820, 700, 10, 5), R('groove', 150, 850, 700, 10, 5), R('groove', 150, 880, 700, 10, 5));
  parts.push(C('accent', 836, 116, 22));
  return { w, h: w, radius: 46, color: 'white', mm: 50, screen: { x: sx, y: sy, w: sw, h: sh, r: 6 }, parts };
}

const quad = (cx, cy, w, h, deg) => {
  const a = (deg * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  return `M${[[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => `${n(cx + x * co - y * si)} ${n(cy + x * si + y * co)}`).join('L')}Z`;
};

function taped(o = {}) {
  const sw = 900, sh = sw / ratioOf(o.ratio, 4 / 3), m = 30, pad = 50;
  const pw = sw + m * 2, ph = sh + m * 2, w = pw + pad * 2, h = ph + pad * 2;
  const parts = [R('paper', pad, pad, pw, ph, 4), R('screen', pad + m, pad + m, sw, sh, 0)];
  parts.push(P('tape', quad(pad + 46, pad + 30, 210, 62, -38), { over: true }));
  parts.push(P('tape', quad(pad + pw - 46, pad + 30, 210, 62, 38), { over: true }));
  return { w, h, radius: 4, glare: false, mm: 180, outline: R('x', pad, pad, pw, ph, 4).d, screen: { x: pad + m, y: pad + m, w: sw, h: sh, r: 0 }, parts };
}

function rail(o = {}) {
  const sw = 860, sh = sw / ratioOf(o.ratio, 2 / 3), over = 30, top = 110, bar = 38;
  const w = sw + over * 2;
  const parts = [
    P('ink', `M${over + 70} ${top + 4}L${w / 2} 16L${w - over - 70} ${top + 4}`, { open: true, sw: 0.9, o: 0.7 }),
    C('keyDark', w / 2, 14, 9),
    R('paper', over, top + bar / 2, sw, sh, 0),
    R('screen', over, top + bar / 2, sw, sh, 0),
    R('wood', 0, top, w, bar, 5, { over: true }),
    R('wood', 0, top + sh, w, bar, 5, { over: true }),
  ];
  return { w, h: top + sh + bar, radius: 0, color: 'oak', glare: false, mm: 420, outline: R('x', over, top + bar / 2, sw, sh, 0).d, screen: { x: over, y: top + bar / 2, w: sw, h: sh, r: 0 }, parts };
}

function pinned(o = {}) {
  const sw = 860, sh = sw / ratioOf(o.ratio, 3 / 4), m = 34, top = 30;
  const w = sw + m * 2, h = top + sh + m * 2;
  const parts = [R('paper', 0, top, w, sh + m * 2, 3), R('screen', m, top + m, sw, sh, 0)];
  parts.push(C('shade', w / 2 + 5, top + 34, 22, { over: true }));
  parts.push(C('accent', w / 2, top + 24, 24, { over: true }));
  parts.push(C('light', w / 2 - 8, top + 16, 7, { over: true }));
  return { w, h, radius: 3, glare: false, mm: 300, outline: R('x', 0, top, w, sh + m * 2, 3).d, screen: { x: m, y: top + m, w: sw, h: sh, r: 0 }, parts };
}

// Helpers for the paper goods below.
const pt = (x, y) => `${n(x)} ${n(y)}`;
const poly = (pts) => `M${pts.map(([x, y]) => pt(x, y)).join('L')}Z`;
const rand = (i, seed = 1) => {
  const v = Math.sin(i * 127.1 + seed * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
// Saw teeth from x0 to x1 along y. A negative amp points the teeth up.
const zigzag = (x0, x1, y, amp, teeth) => {
  const step = (x1 - x0) / teeth;
  let d = '';
  for (let i = 1; i <= teeth; i++) d += `L${pt(x0 + step * (i - 0.5), y + amp)}L${pt(x0 + step * i, y)}`;
  return d;
};
// An uneven torn edge from x0 to x1 along y. The same seed always gives the same tear.
const rough = (x0, x1, y, amp, step, seed) => {
  const count = Math.max(2, Math.round(Math.abs(x1 - x0) / step));
  let d = '';
  for (let i = 1; i < count; i++) d += `L${pt(x0 + ((x1 - x0) * (i + (rand(i, seed + 7) - 0.5) * 0.5)) / count, y + (rand(i, seed) - 0.5) * 2 * amp)}`;
  return `${d}L${pt(x1, y)}`;
};
const barcode = (x, y, w, h, seed = 3, o = {}) => {
  const out = [];
  let cx = x, i = 0;
  while (cx < x + w - 4) {
    const bw = 3 + Math.round(rand(i, seed) * 3) * 3;
    if (i % 2 === 0) out.push(R('keyDark', cx, y, Math.min(bw, x + w - cx), h, 0, o));
    cx += bw;
    i++;
  }
  return out;
};
const perfAt = (x, y, w, h, r, pitch) => {
  const nx = Math.round(w / pitch), ny = Math.round(h / pitch), px = w / nx, py = h / ny;
  let d = `M${pt(x, y)}`;
  for (let i = 0; i < nx; i++) d += `H${n(x + (i + 0.5) * px - r)}A${r} ${r} 0 0 0 ${pt(x + (i + 0.5) * px + r, y)}`;
  d += `H${n(x + w)}`;
  for (let i = 0; i < ny; i++) d += `V${n(y + (i + 0.5) * py - r)}A${r} ${r} 0 0 0 ${pt(x + w, y + (i + 0.5) * py + r)}`;
  d += `V${n(y + h)}`;
  for (let i = nx - 1; i >= 0; i--) d += `H${n(x + (i + 0.5) * px + r)}A${r} ${r} 0 0 0 ${pt(x + (i + 0.5) * px - r, y + h)}`;
  d += `H${n(x)}`;
  for (let i = ny - 1; i >= 0; i--) d += `V${n(y + (i + 0.5) * py + r)}A${r} ${r} 0 0 0 ${pt(x, y + (i + 0.5) * py - r)}`;
  return `${d}Z`;
};
const diamond = (cx, cy, w, h) => poly([[cx, cy - h / 2], [cx + w / 2, cy], [cx, cy + h / 2], [cx - w / 2, cy]]);
const label = (v, fallback, max) => String(v == null || v === '' ? fallback : v).slice(0, max);

function photoStrip(o = {}) {
  const sw = 420, sh = sw / ratioOf(o.ratio, 1 / 3), m = 34, foot = 130, w = sw + m * 2, h = m + sh + foot;
  const parts = [R('paper', 0, 0, w, h, 4), R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 2), R('screen', m, m, sw, sh, 0)];
  for (let i = 1; i < 4; i++) parts.push(R('paper', m - 4, m + (sh * i) / 4 - 13, sw + 8, 26, 0, { over: true }));
  if (o.caption) parts.push(T('text', w / 2, h - foot * 0.42, String(o.caption).slice(0, 22), { size: 30, anchor: 'middle', mono: true }));
  return { w, h, radius: 4, glare: false, mm: 50, screen: { x: m, y: m, w: sw, h: sh, r: 0 }, parts };
}

function postcard(o = {}) {
  const sw = 560, sh = sw / ratioOf(o.ratio, 4 / 5), m = 40, gap = 44, side = 480;
  const w = m + sw + gap + side + m, h = sh + m * 2, x0 = m + sw + gap, x1 = w - m;
  const parts = [R('paper', 0, 0, w, h, 10), R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 3), R('screen', m, m, sw, sh, 2)];
  parts.push(L('hair', x0 - gap / 2 + 20, m + 20, x0 - gap / 2 + 20, h - m - 20, { sw: 2 }));
  parts.push(P('mat', perfAt(x1 - 130, m, 130, 160, 6, 21)), R('accent', x1 - 112, m + 18, 94, 124, 3, { o: 0.85 }));
  parts.push(C('hair', x1 - 150, m + 110, 58, { sw: 2.4 }), C('hair', x1 - 150, m + 110, 44, { sw: 1.4 }));
  parts.push(T('text', x0 + 30, m + 40, 'POSTCARD', { size: 30, mono: true }));
  const base = h - m - 40;
  for (let i = 0; i < 4; i++) parts.push(L('hair', x0 + 30, base - i * 62, x1, base - i * 62, { sw: 2.4 }));
  return { w, h, radius: 10, glare: false, mm: 148, screen: { x: m, y: m, w: sw, h: sh, r: 2 }, parts };
}

function tradingCard(o = {}) {
  const sw = 640, sh = sw / ratioOf(o.ratio, 1.15), b = 36, head = 92, box = 170, foot = 64;
  const w = sw + b * 2, top = b + head, y2 = top + sh + 18, h = y2 + box + foot + b - 8;
  const parts = [R('shell', 0, 0, w, h, 38), R('shellEdge', 3, 3, w - 6, h - 6, 35, { open: true }), R('paper', b - 12, b - 12, w - (b - 12) * 2, h - (b - 12) * 2, 22)];
  parts.push(T('textStrong', b + 10, b + 58, label(o.title, 'Card name', 20), { size: 46, weight: 700 }));
  parts.push(C('accent', w - b - 32, b + 40, 28));
  parts.push(R('paperShade', b - 3, top - 3, sw + 6, sh + 6, 6), R('screen', b, top, sw, sh, 4));
  parts.push(R('mat', b, y2, sw, box, 8));
  for (let i = 0; i < 3; i++) parts.push(L('hair', b + 26, y2 + 46 + i * 40, b + sw - (i === 2 ? 240 : 26), y2 + 46 + i * 40, { sw: 2.6 }));
  for (let i = 0; i < 3; i++) parts.push(R('key', b + i * 118, y2 + box + 18, 100, 34, 17));
  parts.push(T('text', w - b - 4, y2 + box + 44, 'No. 042', { size: 24, anchor: 'end', mono: true }));
  return { w, h, radius: 38, color: 'gold', glare: false, mm: 63, screen: { x: b, y: top, w: sw, h: sh, r: 4 }, parts };
}

function playingCard(o = {}) {
  const sw = 500, sh = sw / ratioOf(o.ratio, 0.72), mx = 118, my = 126, w = sw + mx * 2, h = sh + my * 2;
  const parts = [R('paper', 0, 0, w, h, 44), R('hair', mx - 16, my - 16, sw + 32, sh + 32, 10, { sw: 2.2 }), R('screen', mx, my, sw, sh, 4)];
  for (const [cx, cy, dir] of [[62, 78, 1], [w - 62, h - 78, -1]]) {
    parts.push(P('accent', diamond(cx, cy, 46, 62)), P('accent', diamond(cx, cy + dir * 62, 24, 32)));
  }
  return { w, h, radius: 44, glare: false, mm: 63, screen: { x: mx, y: my, w: sw, h: sh, r: 4 }, parts };
}

function magazine(o = {}) {
  const sw = 800, sh = sw / ratioOf(o.ratio, 0.77), w = sw, h = sh;
  const title = label(o.title, 'ISSUE', 10).toUpperCase();
  const size = Math.min(190, (sw - 90) / (Math.max(title.length, 3) * 0.66));
  const parts = [R('paper', 0, 0, w, h, 4), R('screen', 0, 0, sw, sh, 4)];
  parts.push(T('textStrong', 44, 40 + size * 0.78, title, { size, weight: 800, over: true }));
  parts.push(T('textStrong', 48, 40 + size * 0.78 + 46, 'Spring edition', { size: 28, weight: 600, over: true }));
  parts.push(T('textStrong', w - 48, 40 + size * 0.78 + 46, 'No. 12', { size: 28, anchor: 'end', mono: true, over: true }));
  parts.push(R('paper', 44, h - 150, 170, 104, 4, { over: true }), ...barcode(58, h - 138, 142, 80, 5, { over: true }));
  parts.push(R('shade', 0, 0, 16, h, [4, 0, 0, 4], { over: true }), R('light', 16, 0, 3, h, 0, { over: true, o: 0.5 }));
  return { w, h, radius: 4, theme: 'dark', glare: false, mm: 210, screen: { x: 0, y: 0, w: sw, h: sh, r: 4 }, parts };
}

function bookCover(o = {}) {
  const sw = 700, sh = sw / ratioOf(o.ratio, 2 / 3), pages = 40, w = sw + pages, h = sh;
  const r = [6, 10, 10, 6];
  const parts = [R('paper', sw - 12, 10, pages + 10, sh - 20, [0, 5, 5, 0])];
  for (let i = 1; i < 6; i++) parts.push(L('hair', sw + i * 7, 14, sw + i * 6, sh - 14, { sw: 1.4 }));
  parts.push(R('shell', 0, 0, sw, sh, r), R('screen', 0, 0, sw, sh, r));
  parts.push(R('shade', 0, 0, 36, sh, [6, 0, 0, 6], { over: true, o: 0.7 }), R('shade', 36, 0, 12, sh, 0, { over: true }), R('light', 50, 0, 3, sh, 0, { over: true, o: 0.45 }));
  parts.push(L('hair', 42, 0, 42, sh, { over: true, sw: 1.4, only: ['line', 'clay'] }));
  return { w, h, radius: 8, color: 'midnight', glare: false, mm: 150, outline: R('x', 0, 0, sw, sh, r).d, screen: { x: 0, y: 0, w: sw, h: sh, r }, parts };
}

function newspaper(o = {}) {
  const sw = 760, sh = sw / ratioOf(o.ratio, 1.5), m = 50, w = sw + m * 2;
  const py = m + 214, ty = py + sh + 44, rows = 8, h = ty + rows * 24 + m;
  const d = `M0 0H${w}V${n(h)}${rough(w, 0, h, 9, 22, 4)}Z`;
  const parts = [P('paper', d)];
  parts.push(T('textStrong', w / 2, m + 58, label(o.title, 'Morning Edition', 22), { size: 66, weight: 800, anchor: 'middle' }));
  parts.push(L('hair', m, m + 84, w - m, m + 84, { sw: 4 }), L('hair', m, m + 94, w - m, m + 94, { sw: 1.4 }));
  parts.push(R('keyDark', m, m + 122, sw * 0.86, 28, 3, { o: 0.86 }), R('keyDark', m, m + 164, sw * 0.58, 28, 3, { o: 0.86 }));
  parts.push(R('screen', m, py, sw, sh, 0));
  const cw = (sw - 60) / 3;
  for (let c = 0; c < 3; c++) {
    for (let i = 0; i < rows; i++) {
      const x = m + c * (cw + 30), y = ty + i * 24, last = i === rows - 1 || (c === 1 && i === 3);
      parts.push(L('hair', x, y, x + cw * (last ? 0.55 : 1), y, { sw: 3.2 }));
    }
  }
  return { w, h, radius: 0, glare: false, mm: 280, outline: d, screen: { x: m, y: py, w: sw, h: sh, r: 0 }, parts };
}

function clipboard(o = {}) {
  const sw = 660, sh = sw / ratioOf(o.ratio, 0.75), pm = 44, bm = 46, top = 120;
  const w = sw + (pm + bm) * 2, h = top + sh + pm * 2 + bm, cx = w / 2;
  const parts = [R('wood', 0, 36, w, h - 36, 26), R('paperShade', bm + 4, top + 6, sw + pm * 2, sh + pm * 2, 4), R('paper', bm, top, sw + pm * 2, sh + pm * 2, 4)];
  parts.push(R('screen', bm + pm, top + pm, sw, sh, 0));
  const clip = [[cx - 180, 70, 360, 70, 12], [cx - 96, 6, 192, 86, [34, 34, 8, 8]]];
  for (const [x, y, cw, ch, r] of clip) parts.push(R('chrome', x, y, cw, ch, r, { over: true }), R('hair', x, y, cw, ch, r, { over: true, sw: 2, not: ['line'] }));
  parts.push(C('keyDark', cx, 44, 17, { over: true }), R('shade', cx - 180, 132, 360, 8, 4, { over: true }));
  return { w, h, radius: 26, color: 'oak', glare: false, mm: 230, outline: R('x', 0, 36, w, h - 36, 26).d, screen: { x: bm + pm, y: top + pm, w: sw, h: sh, r: 0 }, parts };
}

function stickyNote(o = {}) {
  const sw = 620, sh = sw / ratioOf(o.ratio, 1), m = 66, head = 40, curl = 56;
  const w = sw + m * 2, h = head + sh + m * 2;
  const d = `M0 0H${w}V${n(h - curl)}L${n(w - curl)} ${n(h)}H0Z`;
  const parts = [P('shellFlat', d), R('shade', 0, 0, w, 70, 0, { o: 0.4 }), R('paperShade', m - 3, head + m - 3, sw + 6, sh + 6, 2), R('screen', m, head + m, sw, sh, 2)];
  parts.push(P('shade', poly([[w, h - curl], [w - curl, h], [w - curl + 18, h - curl + 18]]), { o: 1.4 }));
  parts.push(P('shellLight', poly([[w, h - curl], [w - curl, h], [w - curl - 4, h - curl - 4]])));
  return { w, h, radius: 0, color: 'yellow', glare: false, mm: 76, outline: d, screen: { x: m, y: head + m, w: sw, h: sh, r: 2 }, parts };
}

function spiralNotebook(o = {}) {
  const sw = 680, sh = sw / ratioOf(o.ratio, 0.75), left = 150, m = 56, px = 34;
  const w = px + left + sw + m, h = sh + m * 2;
  const parts = [R('paperShade', px + 8, 8, w - px - 8, h - 4, 12), R('paper', px, 0, w - px, h, 12)];
  parts.push(R('accent', px + left - 30, 0, 3, h, 0, { o: 0.55, not: ['line'] }), R('screen', px + left, m, sw, sh, 2));
  const count = Math.floor((h - 50) / 58), start = (h - (count - 1) * 58) / 2;
  for (let i = 0; i < count; i++) {
    const y = start + i * 58, hx = px + 44;
    parts.push(C('cutout', hx, y, 11));
    parts.push(P('ink', `M${pt(hx + 2, y + 2)}C${pt(hx - 14, y - 30)} ${pt(2, y - 26)} ${pt(5, y + 2)}C${pt(7, y + 16)} ${pt(22, y + 14)} ${pt(30, y + 6)}`, { open: true, sw: 2, over: true }));
  }
  return { w, h, radius: 12, glare: false, mm: 148, outline: R('x', px, 0, w - px, h, 12).d, screen: { x: px + left, y: m, w: sw, h: sh, r: 2 }, parts };
}

function tornPaper(o = {}) {
  const sw = 760, sh = sw / ratioOf(o.ratio, 4 / 3), m = 60, w = sw + m * 2, h = sh + m * 2 + 24;
  const d = `M0 12${rough(0, w, 12, 11, 20, 2)}V${n(h - 12)}${rough(w, 0, h - 12, 11, 20, 9)}Z`;
  const parts = [P('paper', d), R('paperShade', m - 3, m + 9, sw + 6, sh + 6, 0), R('screen', m, m + 12, sw, sh, 0)];
  return { w, h, radius: 0, glare: false, mm: 200, outline: d, screen: { x: m, y: m + 12, w: sw, h: sh, r: 0 }, parts };
}

function ticketStub(o = {}) {
  const sw = 700, sh = sw / ratioOf(o.ratio, 1.6), m = 44, stub = 270, r = 20, nr = 22;
  const px = m + sw + m, w = px + stub, h = sh + m * 2;
  const d = `M${r} 0H${px - nr}A${nr} ${nr} 0 0 0 ${px + nr} 0H${w - r}A${r} ${r} 0 0 1 ${w} ${r}V${n(h - r)}A${r} ${r} 0 0 1 ${w - r} ${n(h)}H${px + nr}A${nr} ${nr} 0 0 0 ${px - nr} ${n(h)}H${r}A${r} ${r} 0 0 1 0 ${n(h - r)}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
  const parts = [P('shell', d), R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 6), R('screen', m, m, sw, sh, 4)];
  const dashes = Math.floor((h - nr * 2 - 20) / 26);
  for (let i = 0; i < dashes; i++) parts.push(L('ink', px, nr + 16 + i * 26, px, nr + 28 + i * 26, { sw: 1, o: 0.4 }));
  const cx = px + stub / 2;
  parts.push(T('textStrong', cx, m + 46, 'ADMIT ONE', { size: 36, weight: 800, anchor: 'middle' }));
  parts.push(T('text', cx, m + 84, 'Row 7  Seat 12', { size: 22, anchor: 'middle', mono: true }));
  parts.push(...barcode(px + 44, h - m - 104, stub - 88, 74, 8), T('text', cx, h - m - 2, 'No. 0042', { size: 20, anchor: 'middle', mono: true }));
  return { w, h, radius: r, color: 'starlight', glare: false, mm: 140, outline: d, screen: { x: m, y: m, w: sw, h: sh, r: 4 }, parts };
}

function receipt(o = {}) {
  const sw = 460, sh = sw / ratioOf(o.ratio, 1), m = 54, w = sw + m * 2, top = 150, y2 = 16 + top + sh + 46;
  const h = y2 + 4 * 44 + 80 + 130, teeth = 22, x1 = w - m;
  const d = `M0 16${zigzag(0, w, 16, -14, teeth)}V${n(h - 16)}${zigzag(w, 0, h - 16, 14, teeth)}Z`;
  const parts = [P('paper', d)];
  parts.push(T('textStrong', w / 2, 86, label(o.title, 'Thank you', 18), { size: 42, weight: 700, anchor: 'middle', mono: true }));
  parts.push(T('text', w / 2, 122, 'Order 0042', { size: 22, anchor: 'middle', mono: true }));
  parts.push(R('screen', m, 16 + top, sw, sh, 0));
  for (let i = 0; i < 4; i++) {
    const y = y2 + i * 44;
    parts.push(L('hair', m, y, m + 150 + rand(i, 3) * 120, y, { sw: 3.4 }), L('hair', x1 - 70, y, x1, y, { sw: 3.4 }));
  }
  const ty = y2 + 4 * 44;
  for (let x = m; x < x1 - 8; x += 22) parts.push(L('ink', x, ty, x + 11, ty, { sw: 0.8, o: 0.45 }));
  parts.push(T('textStrong', m, ty + 52, 'Total', { size: 30, weight: 700, mono: true }), T('textStrong', x1, ty + 52, '42.00', { size: 30, weight: 700, anchor: 'end', mono: true }));
  parts.push(...barcode(m + 60, ty + 86, sw - 120, 70, 11));
  return { w, h, radius: 0, glare: false, mm: 80, outline: d, screen: { x: m, y: 16 + top, w: sw, h: sh, r: 0 }, parts };
}

function priceTag(o = {}) {
  const sw = 500, sh = sw / ratioOf(o.ratio, 0.8), m = 54, cut = 120, head = 190, lift = 150, r = 26;
  const w = sw + m * 2, h = lift + head + sh + m, cx = w / 2, cy = lift + 86;
  const body = `M${cut} ${lift}H${w - cut}L${w} ${lift + cut}V${n(h - r)}A${r} ${r} 0 0 1 ${w - r} ${n(h)}H${r}A${r} ${r} 0 0 1 0 ${n(h - r)}V${lift + cut}Z`;
  const hole = `M${cx - 24} ${cy}a24 24 0 1 0 48 0a24 24 0 1 0 -48 0Z`;
  const parts = [P('shell', body + hole, { evenodd: true }), C('hair', cx, cy, 38, { sw: 3 })];
  parts.push(R('paperShade', m - 3, lift + head - 3, sw + 6, sh + 6, 6), R('screen', m, lift + head, sw, sh, 4));
  parts.push(P('ink', `M${pt(cx - 6, cy + 14)}C${pt(cx - 70, cy - 60)} ${pt(cx - 60, 30)} ${pt(cx + 10, 14)}C${pt(cx + 80, 4)} ${pt(cx + 70, cy - 70)} ${pt(cx + 8, cy + 14)}`, { open: true, sw: 1.5, over: true }));
  return { w, h, radius: r, color: 'sand', glare: false, mm: 60, outline: body, screen: { x: m, y: lift + head, w: sw, h: sh, r: 4 }, parts };
}

function wallCalendar(o = {}) {
  const sw = 760, sh = sw / ratioOf(o.ratio, 1.5), m = 44, bind = 74, cell = 62, rows = 5;
  const w = sw + m * 2, gy = bind + sh + 40 + 84, h = gy + rows * cell + m, cw = sw / 7;
  const parts = [R('paper', 0, 0, w, h, 8)];
  for (let x = 30; x < w - 30; x += 30) parts.push(R('cutout', x, 20, 12, 22, 6));
  parts.push(R('keyDark', w / 2 - 34, 0, 68, 14, 7, { over: true }));
  parts.push(R('screen', m, bind, sw, sh, 2));
  parts.push(T('textStrong', m, bind + sh + 86, label(o.title, 'June', 14), { size: 54, weight: 700 }));
  parts.push(T('text', w - m, bind + sh + 86, 'Mon to Sun', { size: 22, anchor: 'end', mono: true }));
  for (let i = 0; i <= rows; i++) parts.push(L('hair', m, gy + i * cell, w - m, gy + i * cell, { sw: 2 }));
  for (let i = 0; i <= 7; i++) parts.push(L('hair', m + i * cw, gy, m + i * cw, gy + rows * cell, { sw: 2 }));
  parts.push(C('accent', m + cw * 3.5, gy + cell * 2.5, 22, { o: 0.9 }));
  return { w, h, radius: 8, glare: false, mm: 300, screen: { x: m, y: bind, w: sw, h: sh, r: 2 }, parts };
}

function albumPage(o = {}) {
  const sw = 640, sh = sw / ratioOf(o.ratio, 1.25), b = 24, m = 120, c = 78;
  const w = sw + (b + m) * 2, h = sh + (b + m) * 2, x0 = m, y0 = m, x1 = w - m, y1 = h - m;
  const parts = [R('shell', 0, 0, w, h, 8), R('paper', x0, y0, sw + b * 2, sh + b * 2, 2), R('screen', x0 + b, y0 + b, sw, sh, 0)];
  const e = 10;
  for (const [x, y, dx, dy] of [[x0, y0, 1, 1], [x1, y0, -1, 1], [x1, y1, -1, -1], [x0, y1, 1, -1]]) {
    parts.push(P('key', poly([[x - dx * e, y - dy * e], [x + dx * c, y - dy * e], [x - dx * e, y + dy * c]]), { over: true }));
  }
  for (let i = 0; i < 3; i++) parts.push(C('cutout', 40, h * (0.2 + i * 0.3), 13));
  return { w, h, radius: 8, color: 'black', glare: false, mm: 250, screen: { x: x0 + b, y: y0 + b, w: sw, h: sh, r: 0 }, parts };
}

function galleryArch(o = {}) {
  const sw = 700, sh = sw / 0.66, f = 46, w = sw + f * 2, h = sh + f * 2;
  const ro = [w / 2, w / 2, 4, 4], ri = [sw / 2, sw / 2, 0, 0];
  const parts = [R('wood', 0, 0, w, h, ro), R('shellEdge', 5, 5, w - 10, h - 10, [w / 2 - 5, w / 2 - 5, 2, 2], { open: true })];
  parts.push(R('shade', f - 12, f - 12, sw + 24, sh + 24, [sw / 2 + 12, sw / 2 + 12, 0, 0]), R('screen', f, f, sw, sh, ri));
  return { w, h, radius: 4, color: 'oak', mm: 400, outline: R('x', 0, 0, w, h, ro).d, screen: { x: f, y: f, w: sw, h: sh, r: ri }, parts };
}

function galleryRound() {
  const sw = 720, f = 44, mat = 64, d = sw + (f + mat) * 2, c = d / 2;
  const parts = [C('wood', c, c, c), C('shellEdge', c, c, c - 5, { open: true }), C('shade', c, c, c - f + 12), C('mat', c, c, c - f), C('paperShade', c, c, sw / 2 + 5)];
  parts.push(R('screen', f + mat, f + mat, sw, sw, sw / 2));
  return { w: d, h: d, radius: c, color: 'walnut', mm: 300, outline: C('x', c, c, c).d, screen: { x: f + mat, y: f + mat, w: sw, h: sw, r: sw / 2 }, parts };
}

function galleryOrnate(o = {}) {
  const sw = 720, sh = sw / ratioOf(o.ratio, 0.8), f = 124, w = sw + f * 2, h = sh + f * 2;
  const ring = (role, i, r, x = {}) => R(role, i, i, w - i * 2, h - i * 2, r, x);
  const parts = [ring('wood', 0, 14), ring('shellDark', 20, 8), ring('wood', 30, 6), ring('shellLight', 66, 4), ring('wood', 78, 3), ring('shellDark', 104, 2), ring('shellLight', 112, 0)];
  for (const [x, y] of [[48, 48], [w - 48, 48], [w - 48, h - 48], [48, h - 48]]) {
    parts.push(C('wood', x, y, 46), C('shellDark', x, y, 30), C('shellLight', x, y, 16));
  }
  for (const [x, y, rx, ry] of [[w / 2, 48, 70, 20], [w / 2, h - 48, 70, 20], [48, h / 2, 20, 70], [w - 48, h / 2, 20, 70]]) {
    parts.push(E('shellDark', x, y, rx, ry), E('shellLight', x, y, rx * 0.55, ry * 0.55));
  }
  parts.push(R('screen', f, f, sw, sh, 0), R('shade', f, f, sw, 12, 0, { over: true, only: ['real'] }));
  return { w, h, radius: 14, color: 'gold', mm: 600, screen: { x: f, y: f, w: sw, h: sh, r: 0 }, parts };
}

function galleryFloat(o = {}) {
  const sw = 720, sh = sw / ratioOf(o.ratio, 1), f = 24, gap = 64, w = sw + (f + gap) * 2, h = sh + (f + gap) * 2;
  const parts = [R('wood', 0, 0, w, h, 2), R('shellDark', f, f, w - f * 2, h - f * 2, 0), R('shade', f, f, w - f * 2, 22, 0), R('shade', f, f, 22, h - f * 2, 0)];
  parts.push(R('hard', f + gap + 10, f + gap + 14, sw, sh, 0, { o: 0.35, only: ['real'] }), R('screen', f + gap, f + gap, sw, sh, 0));
  return { w, h, radius: 2, color: 'black', glare: false, mm: 400, screen: { x: f + gap, y: f + gap, w: sw, h: sh, r: 0 }, parts };
}

function galleryMuseum(o = {}) {
  const sw = 600, sh = sw / ratioOf(o.ratio, 1.25), f = 22, side = 150, top = 140, bottom = 250;
  const w = sw + (f + side) * 2, h = sh + f * 2 + top + bottom, x = f + side, y = f + top;
  const parts = [R('wood', 0, 0, w, h, 2), R('shade', f - 8, f - 8, w - (f - 8) * 2, h - (f - 8) * 2, 0), R('mat', f, f, w - f * 2, h - f * 2, 0)];
  parts.push(R('hair', x - 26, y - 26, sw + 52, sh + 52, 0, { sw: 1.6 }), R('paperShade', x - 5, y - 5, sw + 10, sh + 10, 0), R('screen', x, y, sw, sh, 0));
  if (o.caption) parts.push(T('text', w / 2, y + sh + 112, String(o.caption).slice(0, 40), { size: 28, anchor: 'middle' }));
  else parts.push(R('chrome', w / 2 - 70, y + sh + 96, 140, 30, 3), R('hair', w / 2 - 70, y + sh + 96, 140, 30, 3, { sw: 1.6, not: ['line'] }));
  return { w, h, radius: 2, color: 'oak', mm: 600, screen: { x, y, w: sw, h: sh, r: 0 }, parts };
}

function easel(o = {}) {
  const sw = 720, sh = sw / ratioOf(o.ratio, 0.8), pad = 110, top = 130, legs = 330;
  const w = sw + pad * 2, h = top + sh + legs, cx = w / 2, by = top + sh;
  const parts = [
    P('shellDark', poly([[cx - 16, 40], [cx + 16, 40], [cx + 30, h - 60], [cx - 30, h - 60]])),
    P('wood', poly([[cx - 60, 20], [cx - 22, 20], [70, h], [24, h]])),
    P('wood', poly([[cx + 22, 20], [cx + 60, 20], [w - 24, h], [w - 70, h]])),
    R('wood', cx - 34, 0, 68, 150, 8),
    R('paperShade', pad + 6, top + 8, sw, sh, 2),
    R('paper', pad, top, sw, sh, 2),
    R('screen', pad, top, sw, sh, 2),
    R('wood', 50, by, w - 100, 40, 6),
    R('shade', 50, by + 40, w - 100, 10, 4),
    R('wood', cx - 76, top - 26, 152, 40, 6, { over: true }),
  ];
  return { w, h, radius: 2, color: 'oak', glare: false, mm: 900, outline: R('x', pad, top, sw, sh, 2).d, ground: { cx, cy: h, rx: w * 0.46, ry: 16 }, screen: { x: pad, y: top, w: sw, h: sh, r: 2 }, parts };
}

function bannerStand(o = {}) {
  const sw = 540, sh = sw / ratioOf(o.ratio, 0.42), pad = 70, w = sw + pad * 2, by = 26 + sh, h = by + 86;
  const parts = [
    R('shellDark', w / 2 - 8, 10, 16, sh, 0),
    R('paper', pad, 26, sw, sh, 0),
    R('screen', pad, 26, sw, sh, 0),
    R('shell', pad - 14, 0, sw + 28, 34, 10, { over: true }),
    R('shellDark', 0, by + 52, 170, 26, 10),
    R('shellDark', w - 170, by + 52, 170, 26, 10),
    R('shell', 24, by - 10, w - 48, 70, 18, { over: true }),
    R('shellEdge', 34, by - 2, w - 68, 6, 3, { over: true, open: true }),
  ];
  return { w, h, radius: 0, color: 'silver', glare: false, mm: 850, outline: R('x', pad, 26, sw, sh, 0).d, ground: { cx: w / 2, cy: h - 6, rx: w * 0.5, ry: 14 }, screen: { x: pad, y: 26, w: sw, h: sh, r: 0 }, parts };
}

function streetSign(o = {}) {
  const sw = 600, sh = sw / ratioOf(o.ratio, 0.7), f = 44, pad = 60, top = 40, plate = 70, legs = 150;
  const bw = sw + f * 2, bh = sh + f * 2 + plate, w = bw + pad * 2, h = top + bh + legs, x0 = pad, y1 = top + bh;
  const parts = [
    P('shellDark', poly([[x0 + 10, y1 - 200], [x0 + 50, y1 - 200], [36, h], [0, h]])),
    P('shellDark', poly([[w - x0 - 50, y1 - 200], [w - x0 - 10, y1 - 200], [w, h], [w - 36, h]])),
    R('keyDark', w / 2 - 70, 10, 140, 44, 16),
    R('wood', x0 + 16, y1 - 20, 44, legs + 8, [0, 0, 8, 8]),
    R('wood', w - x0 - 60, y1 - 20, 44, legs + 8, [0, 0, 8, 8]),
    R('wood', x0, top, bw, bh, 16),
    R('shellEdge', x0 + 4, top + 4, bw - 8, bh - 8, 13, { open: true }),
    R('shade', x0 + f - 10, top + f - 10, sw + 20, sh + 20, 4),
    R('screen', x0 + f, top + f, sw, sh, 2),
    R('shellDark', x0 + f, top + f + sh + 22, sw, plate - 26, 6),
  ];
  return { w, h, radius: 16, color: 'oak', glare: false, mm: 600, outline: R('x', x0, top, bw, bh, 16).d, ground: { cx: w / 2, cy: h - 4, rx: w * 0.5, ry: 14 }, screen: { x: x0 + f, y: top + f, w: sw, h: sh, r: 2 }, parts };
}

function snapFrame(o = {}) {
  const sw = 700, sh = sw / ratioOf(o.ratio, 0.707), f = 46, w = sw + f * 2, h = sh + f * 2;
  const parts = [R('shell', 0, 0, w, h, 16), R('shellEdge', 4, 4, w - 8, h - 8, 13, { open: true }), R('light', 14, 14, w - 28, 5, 2, { o: 0.6 })];
  for (const [x, y, dx, dy] of [[0, 0, 1, 1], [w, 0, -1, 1], [w, h, -1, -1], [0, h, 1, -1]]) parts.push(L('ink', x + dx * 8, y + dy * 8, x + dx * f, y + dy * f, { sw: 0.7, o: 0.45 }));
  parts.push(R('shade', f - 10, f - 10, sw + 20, sh + 20, 3), R('screen', f, f, sw, sh, 0));
  return { w, h, radius: 16, color: 'silver', mm: 420, screen: { x: f, y: f, w: sw, h: sh, r: 0 }, parts };
}

function recordSleeve() {
  const sw = 760, r = sw * 0.47, peek = 270, cx = sw - r + peek, cy = sw / 2, w = sw + peek, h = sw;
  const parts = [C('keyDark', cx, cy, r)];
  for (let i = 0; i < 6; i++) parts.push(C('shellEdge', cx, cy, r - 16 - i * 26, { open: true }), C('hair', cx, cy, r - 16 - i * 26, { sw: 1.2, only: ['line', 'clay'] }));
  parts.push(C('accent', cx, cy, r * 0.34), C('paper', cx, cy, 11));
  parts.push(R('paper', 0, 0, sw, sw, 3), R('screen', 0, 0, sw, sw, 3), R('shade', sw - 10, 0, 10, sw, [0, 3, 3, 0], { over: true }));
  return { w, h, radius: 3, color: 'black', glare: false, mm: 310, outline: R('x', 0, 0, sw, sw, 3).d + C('x', cx, cy, r).d, screen: { x: 0, y: 0, w: sw, h: sw, r: 3 }, parts };
}

function discCase(o = {}) {
  const sw = 720, sh = sw / ratioOf(o.ratio, 1), hinge = 92, rim = 16, w = hinge + sw + rim, h = sh + rim * 2;
  const parts = [R('shell', 0, 0, w, h, 10), R('shellEdge', 3, 3, w - 6, h - 6, 8, { open: true }), R('key', 10, 10, hinge - 22, h - 20, 5)];
  for (let i = 0; i < 5; i++) parts.push(L('hair', 24 + i * 11, 22, 24 + i * 11, h - 22, { sw: 1.6 }));
  parts.push(R('key', w - 12, h * 0.3, 8, 70, 3), R('key', w - 12, h * 0.7 - 70, 8, 70, 3));
  parts.push(R('screen', hinge, rim, sw, sh, 3), R('light', hinge, rim, sw, 7, 2, { over: true, o: 0.5 }));
  return { w, h, radius: 10, color: 'silver', mm: 142, screen: { x: hinge, y: rim, w: sw, h: sh, r: 3 }, parts };
}

function cassetteTape() {
  const w = 1000, h = 630, lx = 64, ly = 56, lw = 872, lh = 392;
  const parts = [R('shell', 0, 0, w, h, 36), R('shellEdge', 4, 4, w - 8, h - 8, 32, { open: true }), R('shade', lx - 8, ly - 8, lw + 16, lh + 16, 22), R('screen', lx, ly, lw, lh, 16)];
  parts.push(R('keyDark', 270, 226, 460, 150, 26, { over: true }), R('light', 286, 240, 428, 122, 16, { over: true, o: 0.16 }));
  for (const cx of [376, 624]) {
    parts.push(C('paper', cx, 301, 50, { over: true }), C('keyDark', cx, 301, 22, { over: true }));
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      parts.push(R('paper', cx + Math.cos(a) * 17 - 4, 301 + Math.sin(a) * 17 - 4, 8, 8, 2, { over: true }));
    }
  }
  parts.push(R('shade', 440, 278, 120, 46, 6, { over: true, o: 2 }));
  parts.push(P('shellDark', poly([[176, h], [222, 486], [778, 486], [824, h]])));
  for (const x of [300, 420, 580, 700]) parts.push(C('cutout', x, 566, x === 420 || x === 580 ? 14 : 20));
  for (const [x, y] of [[40, 40], [w - 40, 40], [40, h - 40], [w - 40, h - 40], [w / 2, 600]]) parts.push(C('groove', x, y, 10), C('hair', x, y, 10, { sw: 1.2, only: ['line'] }));
  return { w, h, radius: 36, color: 'graphite', glare: false, mm: 100, screen: { x: lx, y: ly, w: lw, h: lh, r: 16 }, parts };
}

function gameCartridge() {
  const w = 760, h = 860, lx = 96, ly = 232, lw = w - 192, lh = 450;
  const body = `M34 0H${w - 34}A34 34 0 0 1 ${w} 34V${h - 110}H${w - 46}V${h - 20}A20 20 0 0 1 ${w - 66} ${h}H66A20 20 0 0 1 46 ${h - 20}V${h - 110}H0V34A34 34 0 0 1 34 0Z`;
  const parts = [P('shell', body)];
  for (let i = 0; i < 5; i++) parts.push(R('shellDark', 86, 48 + i * 28, w - 172, 13, 6));
  parts.push(R('shellDark', lx - 26, ly - 26, lw + 52, lh + 52, 22), R('screen', lx, ly, lw, lh, 10));
  parts.push(P('key', poly([[w / 2 - 34, h - 96], [w / 2 + 34, h - 96], [w / 2, h - 50]])));
  return { w, h, radius: 34, color: 'titanium', glare: false, mm: 57, outline: body, screen: { x: lx, y: ly, w: lw, h: lh, r: 10 }, parts };
}

function floppyDisk() {
  const w = 900, h = 900, r = 26, cut = 74, lx = 150, ly = 420, lw = 600, lh = 440;
  const body = `M${r} 0H${w - cut}L${w} ${cut}V${h - r}A${r} ${r} 0 0 1 ${w - r} ${h}H${r}A${r} ${r} 0 0 1 0 ${h - r}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
  const parts = [P('shell', body), R('chrome', 230, 0, 440, 280, [0, 0, 10, 10]), R('hair', 230, 0, 440, 280, [0, 0, 10, 10], { sw: 2, not: ['line'] }), R('keyDark', 520, 44, 104, 196, 8)];
  parts.push(R('paper', lx - 36, ly - 36, lw + 72, h - ly + 36, [14, 14, 0, 0]), R('screen', lx, ly, lw, lh, 6));
  parts.push(R('cutout', 44, h - 96, 46, 46, 5), R('key', w - 90, h - 96, 46, 46, 5), P('key', poly([[60, 60], [100, 60], [80, 96]])));
  return { w, h, radius: r, color: 'black', glare: false, mm: 90, outline: body, screen: { x: lx, y: ly, w: lw, h: lh, r: 6 }, parts };
}

function lanyardBadge(o = {}) {
  const sw = 540, sh = sw / ratioOf(o.ratio, 0.72), m = 36, lift = 300, head = 104;
  const w = sw + m * 2, h = lift + head + sh + m, cx = w / 2, r = 30;
  const slot = R('x', cx - 62, lift + 34, 124, 28, 14).d;
  const holder = R('x', 0, lift, w, h - lift, r).d;
  const parts = [
    P('band', poly([[cx - 190, 0], [cx - 140, 0], [cx + 4, lift - 56], [cx - 30, lift - 30]])),
    P('band', poly([[cx + 140, 0], [cx + 190, 0], [cx + 30, lift - 30], [cx - 4, lift - 56]])),
    R('chrome', cx - 30, lift - 76, 60, 128, 14, { over: true }),
    R('hair', cx - 30, lift - 76, 60, 128, 14, { over: true, sw: 2, not: ['line'] }),
    C('keyDark', cx, lift - 46, 10, { over: true }),
    P('paper', holder + slot, { evenodd: true }),
    R('paperShade', m - 3, lift + head - 3, sw + 6, sh + 6, 10),
    R('screen', m, lift + head, sw, sh, 8),
  ];
  return { w, h, radius: r, glare: false, mm: 86, outline: holder, screen: { x: m, y: lift + head, w: sw, h: sh, r: 8 }, parts };
}

function toteBag(o = {}) {
  const sw = 440, sh = sw / ratioOf(o.ratio, 1), w = 840, top = 300, bh = sh + 400, h = top + bh;
  const body = `M40 ${top}H${w - 40}L${w - 8} ${n(h - 26)}Q${w - 6} ${n(h)} ${w - 34} ${n(h)}H34Q6 ${n(h)} 8 ${n(h - 26)}Z`;
  const strap = (x0, x1) => `M${x0} ${top + 60}C${x0} ${-20} ${x1} ${-20} ${x1} ${top + 60}H${x1 - 46}C${x1 - 46} ${60} ${x0 + 46} ${60} ${x0 + 46} ${top + 60}Z`;
  const sx = (w - sw) / 2, sy = top + (bh - sh) / 2 + 20;
  const parts = [P('shellDark', strap(260, 580), { o: 0.9 }), P('shell', body), P('shell', strap(230, 610), { over: false })];
  parts.push(L('hair', 44, top + 46, w - 44, top + 46, { sw: 2 }));
  for (const x of [230, 564]) parts.push(R('hair', x + 5, top + 8, 36, 44, 2, { sw: 1.6 }));
  parts.push(R('screen', sx, sy, sw, sh, 0));
  return { w, h, radius: 20, color: 'beige', glare: false, mm: 380, outline: body, screen: { x: sx, y: sy, w: sw, h: sh, r: 0 }, parts };
}

function tShirt(o = {}) {
  const sw = 380, sh = sw / ratioOf(o.ratio, 0.8), w = 1000, sy = 270, h = Math.max(1060, sy + sh + 190), b = h;
  const body = `M340 36C400 118 600 118 660 36L800 80L1000 262L874 424L790 356V${n(b - 30)}Q790 ${n(b)} 760 ${n(b)}H240Q210 ${n(b)} 210 ${n(b - 30)}V356L126 424L0 262L200 80Z`;
  const parts = [P('shell', body)];
  parts.push(P('hair', 'M322 44C392 150 608 150 678 44', { open: true, sw: 2.4 }));
  parts.push(L('hair', 28, 286, 146, 442, { sw: 2 }), L('hair', 972, 286, 854, 442, { sw: 2 }), L('hair', 214, b - 40, 786, b - 40, { sw: 2 }));
  parts.push(R('screen', 500 - sw / 2, sy, sw, sh, 0));
  return { w, h, radius: 20, color: 'white', glare: false, mm: 520, outline: body, screen: { x: 500 - sw / 2, y: sy, w: sw, h: sh, r: 0 }, parts };
}

function envelope(o = {}) {
  const sw = 640, sh = sw / ratioOf(o.ratio, 1.4), b = 16, pad = 54, w = sw + (b + pad) * 2, eh = 440;
  // The top of the envelope sits just low enough that the front never covers the picture.
  const et = b + sh + 10 - (eh * 0.5 * (pad + b)) / (w / 2), h = et + eh, cw = sw + b * 2;
  const vy = (x) => et + (eh * 0.5 * Math.min(x, w - x)) / (w / 2);
  const front = `M0 ${n(et)}L${w / 2} ${n(et + eh * 0.5)}L${w} ${n(et)}V${n(h - 12)}Q${w} ${n(h)} ${w - 12} ${n(h)}H12Q0 ${n(h)} 0 ${n(h - 12)}Z`;
  const parts = [
    R('key', 0, et, w, eh, 12, { not: ['line'] }),
    P('key', poly([[0, et + 2], [w / 2, et - 170], [w, et + 2]]), { not: ['line'] }),
    R('paper', pad, 0, cw, et + eh - 30, 4, { not: ['line'] }),
    P('paper', poly([[pad, vy(pad)], [pad, 0], [pad + cw, 0], [pad + cw, vy(pad + cw)]]), { only: ['line'], open: true }),
    R('screen', pad + b, b, sw, sh, 2),
    P('shell', front, { over: true }),
    L('hair', 6, h - 6, w / 2 - 40, et + eh * 0.56, { over: true, sw: 1.6 }),
    L('hair', w - 6, h - 6, w / 2 + 40, et + eh * 0.56, { over: true, sw: 1.6 }),
  ];
  return { w, h, radius: 12, color: 'sand', glare: false, mm: 230, outline: R('x', 0, et, w, eh, 12).d + R('x', pad, 0, cw, et, 4).d, screen: { x: pad + b, y: b, w: sw, h: sh, r: 2 }, parts };
}

function certificate(o = {}) {
  const sw = 800, sh = sw / ratioOf(o.ratio, 1.41), m = 96, foot = 190, w = sw + m * 2, h = m + sh + foot + 56;
  const parts = [R('paper', 0, 0, w, h, 4), R('hair', 26, 26, w - 52, h - 52, 0, { sw: 5 }), R('hair', 44, 44, w - 88, h - 88, 0, { sw: 1.6 })];
  for (const [x, y] of [[35, 35], [w - 35, 35], [35, h - 35], [w - 35, h - 35]]) parts.push(P('accent', diamond(x, y, 34, 34)));
  parts.push(R('paperShade', m - 3, m - 3, sw + 6, sh + 6, 0), R('screen', m, m, sw, sh, 0));
  const ly = m + sh + 118;
  for (const x of [m, m + 300]) parts.push(L('hair', x, ly, x + 240, ly, { sw: 2.6 }), L('hair', x + 50, ly + 28, x + 190, ly + 28, { sw: 1.6 }));
  const cx = w - m - 90, cy = m + sh + 80, pts = [];
  for (let i = 0; i < 40; i++) {
    const a = (i * Math.PI) / 20, rad = i % 2 ? 60 : 72;
    pts.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad]);
  }
  parts.push(P('accent', poly([[cx - 40, cy + 30], [cx - 6, cy + 30], [cx - 12, cy + 112], [cx - 34, cy + 94], [cx - 56, cy + 108]]), { o: 0.85 }));
  parts.push(P('accent', poly([[cx + 6, cy + 30], [cx + 40, cy + 30], [cx + 56, cy + 108], [cx + 34, cy + 94], [cx + 12, cy + 112]]), { o: 0.85 }));
  parts.push(P('accent', poly(pts)), C('light', cx, cy, 46, { o: 0.5 }), C('accent', cx, cy, 39));
  return { w, h, radius: 4, glare: false, mm: 297, screen: { x: m, y: m, w: sw, h: sh, r: 0 }, parts };
}

function photoStack(o = {}) {
  const sw = 680, sh = sw / ratioOf(o.ratio, 1), b = 34, pad = 86, pw = sw + b * 2, ph = sh + b * 2;
  const w = pw + pad * 2, h = ph + pad * 2, cx = w / 2, cy = h / 2;
  const parts = [P('paper', quad(cx + 8, cy + 10, pw, ph, 7)), P('paper', quad(cx - 10, cy + 4, pw, ph, -5)), R('paperShade', pad + 4, pad + 6, pw, ph, 3), R('paper', pad, pad, pw, ph, 3)];
  parts.push(R('screen', pad + b, pad + b, sw, sh, 0));
  return { w, h, radius: 3, glare: false, mm: 110, outline: R('x', pad, pad, pw, ph, 3).d, screen: { x: pad + b, y: pad + b, w: sw, h: sh, r: 0 }, parts };
}

function canvasWrap(o = {}) {
  const sw = 800, sh = sw / ratioOf(o.ratio, 1.25), d = 38, w = sw + d, h = sh + d;
  const side = poly([[sw, 0], [w, d], [w, h], [sw, sh]]), under = poly([[0, sh], [sw, sh], [w, h], [d, h]]);
  const parts = [P('key', side), P('shellDark', under), R('paper', 0, 0, sw, sh, 0), R('screen', 0, 0, sw, sh, 0)];
  parts.push(L('hair', sw, sh, w, h, { sw: 1.4 }));
  return { w, h, radius: 0, color: 'starlight', glare: false, mm: 500, outline: poly([[0, 0], [sw, 0], [w, d], [w, h], [d, h], [0, sh]]), screen: { x: 0, y: 0, w: sw, h: sh, r: 0 }, parts };
}

function deskFrame(o = {}) {
  const sw = 640, sh = sw / ratioOf(o.ratio, 1.4), f = 30, mat = 62, w = sw + (f + mat) * 2, fh = sh + (f + mat) * 2, h = fh + 40;
  // The strut leans out behind the frame, so only its foot shows.
  const y0 = fh * 0.4, t = (fh - y0) / (h - y0), tr = 80 / 170;
  const parts = [P('shellDark', poly([[w - 170, y0], [w - 80, y0], [w + 90, h], [w - 10, h]]), { not: ['line'] })];
  parts.push(P('ink', `M${pt(w, y0 + (h - y0) * tr)}L${pt(w + 90, h)}L${pt(w - 10, h)}L${pt(w - 170 + 160 * t, fh)}`, { open: true, sw: 1.6, only: ['line'] }));
  parts.push(R('shell', 0, 0, w, fh, 10), R('shellEdge', 4, 4, w - 8, fh - 8, 7, { open: true }), R('shade', f - 8, f - 8, w - (f - 8) * 2, fh - (f - 8) * 2, 3), R('mat', f, f, w - f * 2, fh - f * 2, 2));
  parts.push(R('paperShade', f + mat - 4, f + mat - 4, sw + 8, sh + 8, 0), R('screen', f + mat, f + mat, sw, sh, 0));
  return { w: w + 90, h, radius: 10, color: 'silver', mm: 200, outline: R('x', 0, 0, w, fh, 10).d, ground: { cx: w / 2 + 30, cy: h - 4, rx: w * 0.52, ry: 12 }, screen: { x: f + mat, y: f + mat, w: sw, h: sh, r: 0 }, parts };
}

function posterPeg(o = {}) {
  const sw = 640, sh = sw / ratioOf(o.ratio, 0.75), b = 28, pad = 70, top = 110, pw = sw + b * 2, w = pw + pad * 2, h = top + sh + b * 2;
  const parts = [P('ink', `M0 54Q${w / 2} 104 ${w} 54`, { open: true, sw: 0.9, o: 0.75 }), R('paper', pad, top, pw, sh + b * 2, 3), R('screen', pad + b, top + b, sw, sh, 0)];
  for (const x of [pad + pw * 0.22, pad + pw * 0.78]) {
    parts.push(R('wood', x - 17, 30, 34, 126, 7, { over: true }), L('hair', x, 40, x, 150, { over: true, sw: 1.4 }));
    parts.push(R('chrome', x - 21, 76, 42, 12, 4, { over: true }), R('hair', x - 21, 76, 42, 12, 4, { over: true, sw: 1.4, not: ['line'] }));
  }
  return { w, h, radius: 3, color: 'oak', glare: false, mm: 300, outline: R('x', pad, top, pw, sh + b * 2, 3).d, screen: { x: pad + b, y: top + b, w: sw, h: sh, r: 0 }, parts };
}

const def = (id, name, make, tags, note = '', extra = {}) => ({ id, name, family: 'print', flexible: true, colors: [], tags, note, make, ...extra });
const WOODS = ['walnut', 'oak', 'black', 'white', 'gold'];

export const prints = [
  def('instant', 'Instant Photo', (o) => instant(o), ['instant film', 'square', 'caption'], 'Set caption to write a line under the photo.'),
  def('instant-wide', 'Instant Photo Wide', (o) => instant(o, true), ['instant film', 'landscape', 'caption']),
  def('gallery', 'Gallery Frame', (o) => gallery(o), ['wood', 'mat', 'art'], 'The colour option sets the wood.', { colors: WOODS }),
  def('gallery-thin', 'Gallery Frame Thin', (o) => gallery(o, true), ['metal', 'poster', 'art'], '', { colors: ['black', 'white', 'gold', 'silver', 'oak'] }),
  def('film', 'Film Strip', film, ['35mm', 'sprockets', 'cinema'], '', { colors: ['ink', 'walnut', 'orange'] }),
  def('stamp', 'Postage Stamp', stamp, ['perforated', 'mail']),
  def('slide', 'Slide Mount', slide, ['35mm', 'projector', 'retro'], '', { flexible: false, colors: ['white', 'beige', 'graphite', 'yellow'] }),
  def('taped', 'Taped Print', taped, ['washi tape', 'scrapbook', 'wall']),
  def('poster-rail', 'Poster Rail', rail, ['hanger', 'wood', 'wall'], 'The colour option sets the wood.', { colors: WOODS }),
  def('poster-pin', 'Pinned Print', pinned, ['push pin', 'cork board'], 'The accent option sets the pin colour.'),
  def('poster-peg', 'Pegged Print', posterPeg, ['clothespin', 'string', 'wall'], 'The colour option sets the wood of the pegs.', { colors: WOODS }),
  def('photo-strip', 'Photo Booth Strip', photoStrip, ['photo booth', 'four panels', 'tall'], 'One tall picture shows through four windows. Set caption to print a line at the foot.'),
  def('photo-stack', 'Photo Stack', photoStack, ['pile', 'prints', 'scrapbook']),
  def('album-page', 'Album Page', albumPage, ['photo corners', 'scrapbook', 'vintage'], 'The colour option sets the page.', { colors: ['black', 'graphite', 'forest', 'midnight', 'sand', 'beige'] }),
  def('torn-paper', 'Torn Paper', tornPaper, ['ripped', 'rough edge', 'scrap']),
  def('sticky-note', 'Sticky Note', stickyNote, ['memo', 'square', 'desk'], 'The colour option sets the paper.', { colors: ['yellow', 'pink', 'sky', 'sage', 'orange', 'lilac'] }),
  def('spiral-notebook', 'Spiral Notebook', spiralNotebook, ['binding', 'page', 'sketchbook']),
  def('clipboard', 'Clipboard', clipboard, ['clip', 'board', 'checklist'], 'The colour option sets the board.', { colors: ['oak', 'walnut', 'black', 'white', 'sky'] }),
  def('postcard', 'Postcard', postcard, ['mail', 'stamp', 'travel'], 'The accent option sets the stamp colour.'),
  def('envelope', 'Envelope', envelope, ['mail', 'letter', 'invitation'], 'The picture is a card standing in the open envelope.', { colors: ['sand', 'starlight', 'white', 'rose', 'sky', 'sage', 'red'] }),
  def('magazine', 'Magazine Cover', magazine, ['masthead', 'editorial', 'cover'], 'Set title to change the masthead. Set theme to light for dark lettering.'),
  def('book-cover', 'Book Cover', bookCover, ['hardcover', 'novel', 'spine'], '', { colors: ['midnight', 'forest', 'red', 'black', 'sand', 'white'] }),
  def('newspaper', 'Newspaper Clipping', newspaper, ['headline', 'press', 'columns'], 'Set title to change the name of the paper.'),
  def('certificate', 'Certificate', certificate, ['award', 'seal', 'diploma'], 'The accent option sets the seal colour.'),
  def('trading-card', 'Trading Card', tradingCard, ['collectible', 'game card', 'stats'], 'Set title to name the card.', { colors: ['gold', 'silver', 'sky', 'sage', 'rose', 'lilac', 'red', 'black'] }),
  def('playing-card', 'Playing Card', playingCard, ['deck', 'pips', 'game'], 'The accent option sets the pip colour.'),
  def('ticket-stub', 'Ticket Stub', ticketStub, ['event', 'admit one', 'perforated'], '', { colors: ['starlight', 'yellow', 'rose', 'sky', 'sage', 'white'] }),
  def('receipt', 'Receipt', receipt, ['till roll', 'shop', 'zigzag'], 'Set title to change the line at the top.'),
  def('price-tag', 'Price Tag', priceTag, ['label', 'string', 'kraft'], '', { colors: ['sand', 'beige', 'white', 'black', 'rose', 'sage'] }),
  def('wall-calendar', 'Wall Calendar', wallCalendar, ['month', 'grid', 'planner'], 'Set title to change the month.'),
  def('gallery-arch', 'Arch Frame', galleryArch, ['arched', 'wood', 'art'], 'The colour option sets the wood.', { colors: WOODS, flexible: false }),
  def('gallery-round', 'Round Frame', galleryRound, ['circle', 'porthole', 'mat'], 'The colour option sets the wood.', { colors: WOODS, flexible: false }),
  def('gallery-ornate', 'Ornate Frame', galleryOrnate, ['gilded', 'classic', 'museum'], '', { colors: ['gold', 'walnut', 'black', 'white', 'silver'] }),
  def('gallery-float', 'Float Frame', galleryFloat, ['shadow box', 'modern', 'art'], '', { colors: ['black', 'white', 'oak', 'walnut'] }),
  def('gallery-museum', 'Museum Frame', galleryMuseum, ['wide mat', 'plaque', 'art'], 'Set caption to write a line on the mat.', { colors: WOODS }),
  def('snap-frame', 'Snap Frame', snapFrame, ['poster holder', 'aluminium', 'shop'], '', { colors: ['silver', 'black', 'white', 'gold', 'red'] }),
  def('desk-frame', 'Desk Frame', deskFrame, ['photo frame', 'stand', 'shelf'], '', { colors: ['silver', 'gold', 'black', 'white', 'rose', 'walnut'] }),
  def('canvas-wrap', 'Canvas Wrap', canvasWrap, ['stretched canvas', 'depth', 'art']),
  def('easel', 'Easel', easel, ['canvas', 'studio', 'painting'], 'The colour option sets the wood.', { colors: WOODS }),
  def('banner-stand', 'Banner Stand', bannerStand, ['roll up', 'trade show', 'event'], '', { colors: ['silver', 'black', 'white'] }),
  def('street-sign', 'Street Sign', streetSign, ['a-frame', 'sandwich board', 'cafe'], 'The colour option sets the wood.', { colors: WOODS }),
  def('record-sleeve', 'Record Sleeve', recordSleeve, ['vinyl', 'album art', 'music'], 'The accent option sets the label on the disc.', { flexible: false }),
  def('disc-case', 'Disc Case', discCase, ['jewel case', 'album art', 'music'], '', { colors: ['silver', 'white', 'black', 'sky'] }),
  def('cassette-tape', 'Cassette Tape', cassetteTape, ['mixtape', 'retro', 'music'], 'The picture is the label behind the tape window.', { flexible: false, colors: ['graphite', 'black', 'white', 'yellow', 'red', 'sky', 'clay'] }),
  def('game-cartridge', 'Game Cartridge', gameCartridge, ['retro', 'label', 'console'], '', { flexible: false, colors: ['titanium', 'graphite', 'yellow', 'red', 'blue', 'purple'] }),
  def('floppy-disk', 'Floppy Disk', floppyDisk, ['retro', 'label', 'save'], '', { flexible: false, colors: ['black', 'blue', 'red', 'yellow', 'teal', 'white'] }),
  def('lanyard-badge', 'Lanyard Badge', lanyardBadge, ['pass', 'conference', 'id card'], 'Set the strap colour with the band option.'),
  def('tote-bag', 'Tote Bag', toteBag, ['canvas bag', 'merch', 'print'], '', { colors: ['beige', 'sand', 'black', 'white', 'forest', 'blue'] }),
  def('t-shirt', 'T-shirt', tShirt, ['tee', 'merch', 'apparel'], '', { colors: ['white', 'black', 'graphite', 'sand', 'sky', 'sage', 'red', 'blue'] }),
];
