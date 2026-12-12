// Watches and bands.
import { R, C, P, L, E, n, rr, circle } from '../shapes.js';

const COLORS = ['graphite', 'silver', 'starlight', 'gold', 'midnight', 'red', 'black'];

function strap(cx, w0, w1, y0, y1) {
  return `M${n(cx - w0 / 2)} ${n(y0)}H${n(cx + w0 / 2)}L${n(cx + w1 / 2)} ${n(y1)}H${n(cx - w1 / 2)}Z`;
}

function watch(p = {}) {
  const o = { w: 300, h: 364, r: 88, band: 7, bezel: 15, strap: 150, round: false, sport: false, ...p };
  const W = o.w + 18, bx = 4, cx = bx + o.w / 2, top = o.strap, H = o.h + o.strap * 2;
  const parts = [];
  parts.push(P('band', strap(cx, o.w * 0.74, o.w * 0.64, top + o.h * 0.12, 0)));
  parts.push(P('band', strap(cx, o.w * 0.74, o.w * 0.64, top + o.h * 0.88, H)));
  if (o.sport) {
    parts.push(R('shellDark', bx + o.w - 6, top + o.h * 0.26, 16, o.h * 0.48, 8));
    parts.push(R('accent', bx - 6, top + o.h * 0.4, 12, o.h * 0.2, 5));
  }
  parts.push(R('button', bx + o.w - 3, top + o.h * 0.3, 15, o.h * 0.17, 6));
  if (!o.round) parts.push(R('button', bx + o.w - 3, top + o.h * 0.56, 9, o.h * 0.2, 4));
  const r = o.round ? o.w / 2 : o.r;
  parts.push(R('shell', bx, top, o.w, o.h, r));
  parts.push(R('shellEdge', bx + 2, top + 2, o.w - 4, o.h - 4, r - 2, { open: true }));
  parts.push(R('bezel', bx + o.band, top + o.band, o.w - o.band * 2, o.h - o.band * 2, r - o.band));
  const ins = o.band + o.bezel;
  const sr = o.round ? (o.w - ins * 2) / 2 : Math.max(r - ins, 10);
  const screen = { x: bx + ins, y: top + ins, w: o.w - ins * 2, h: o.h - ins * 2, r: sr };
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, sr));
  if (o.extra) o.extra({ parts, o, bx, cx, top, W, H, screen });
  return { w: W, h: H, radius: r, outline: `${R('x', bx, top, o.w, o.h, r).d}`, screen, parts, mm: 44 };
}

// A small mark that shows in every finish: light on metal, a dent in clay, a stroke in line.
function tick(x1, y1, x2, y2, w = 3) {
  const a = Math.atan2(y2 - y1, x2 - x1), px = (Math.sin(a) * w) / 2, py = (-Math.cos(a) * w) / 2;
  const d = `M${n(x1 + px)} ${n(y1 + py)}L${n(x2 + px)} ${n(y2 + py)}L${n(x2 - px)} ${n(y2 - py)}L${n(x1 - px)} ${n(y1 - py)}Z`;
  return [P('light', d, { only: ['real'], o: 0.75 }), P('groove', d, { only: ['clay'] }), L('hair', x1, y1, x2, y2, { only: ['line'] })];
}

function diverTicks({ parts, o, cx, top }) {
  const cy = top + o.h / 2, r1 = o.w / 2 - 6, r0 = o.w / 2 - o.band + 5;
  for (let k = 0; k < 60; k++) {
    const a = (k / 60) * Math.PI * 2, big = k % 5 === 0;
    const ri = big ? r0 : r0 + (r1 - r0) * 0.55;
    parts.push(...tick(cx + Math.sin(a) * ri, cy - Math.cos(a) * ri, cx + Math.sin(a) * r1, cy - Math.cos(a) * r1, big ? 5 : 2.2));
  }
  parts.push(P('accent', `M${n(cx - 9)} ${n(top + 7)}h18l-9 15z`));
}

function kidsLens({ parts, o, cx, top }) {
  parts.push(C('lens', cx, top + o.band / 2 + 1, 6.5));
  parts.push(R('accent', cx - 36, top + o.h - o.band + 9, 72, 13, 6.5));
}

function leftKeys({ parts, o, bx, top }) {
  const i = parts.findIndex((p) => p.role === 'shell');
  parts.splice(i, 0, R('button', bx - 8, top + o.h * 0.24, 12, o.h * 0.2, 5), R('button', bx - 8, top + o.h * 0.54, 12, o.h * 0.2, 5));
  for (let k = parts.length - 1; k >= 0; k--) if (parts[k].role === 'button' && parts[k].d.startsWith(`M${n(bx + o.w - 3)}`)) parts.splice(k, 1);
}

// Eight sides and four screws.
function rugged() {
  const w = 350, strapLen = 150, W = w + 30, bx = 15, cx = bx + w / 2, top = strapLen, H = w + strapLen * 2, cy = top + w / 2;
  const oct = (r) => {
    const pts = [];
    for (let k = 0; k < 8; k++) { const a = Math.PI / 8 + (k * Math.PI) / 4; pts.push(`${n(cx + Math.sin(a) * r)} ${n(cy - Math.cos(a) * r)}`); }
    return `M${pts.join('L')}Z`;
  };
  const parts = [];
  parts.push(P('band', strap(cx, w * 0.62, w * 0.56, top + w * 0.12, 0)), P('band', strap(cx, w * 0.62, w * 0.56, top + w * 0.88, H)));
  for (const sx of [-1, 1]) for (const y of [0.34, 0.66]) parts.push(R('button', cx + sx * (w / 2 + 2) - 9, top + w * y - 22, 18, 44, 6));
  parts.push(P('shell', oct(w / 2 / Math.cos(Math.PI / 8))));
  parts.push(P('shellDark', oct(w / 2 / Math.cos(Math.PI / 8) - 16)));
  for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + (k * Math.PI) / 2; parts.push(C('key', cx + Math.sin(a) * (w / 2 - 6), cy - Math.cos(a) * (w / 2 - 6), 7)); }
  const sr = w / 2 - 44;
  parts.push(C('bezel', cx, cy, sr + 10));
  const screen = { x: cx - sr, y: cy - sr, w: sr * 2, h: sr * 2, r: sr };
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, sr));
  return { w: W, h: H, radius: 60, outline: oct(w / 2 / Math.cos(Math.PI / 8)), screen, parts, mm: 50 };
}

// The resin digital watch of the eighties, and its calculator cousin.
function digital(calc) {
  const w = 300, h = calc ? 330 : 290, strapLen = 150, W = w + 24, bx = 12, cx = bx + w / 2, top = strapLen, H = h + strapLen * 2;
  const parts = [];
  const tuck = calc ? 10 : h * 0.12;
  parts.push(P('band', strap(cx, w * 0.8, w * 0.66, top + tuck, 0)), P('band', strap(cx, w * 0.8, w * 0.66, top + h - tuck, H)));
  for (const sx of [-1, 1]) for (const y of [0.26, 0.74]) parts.push(R('button', cx + sx * (w / 2 + 1) - 7, top + h * y - 17, 14, 34, 5));
  parts.push(R('shell', bx, top, w, h, calc ? 34 : [70, 70, 70, 70]));
  parts.push(R('shellEdge', bx + 2, top + 2, w - 4, h - 4, calc ? 32 : 68, { open: true }));
  parts.push(R('face', bx + 14, top + 14, w - 28, h - 28, calc ? 22 : 56));
  let screen;
  if (calc) {
    screen = { x: bx + 34, y: top + 34, w: w - 68, h: 82, r: 6 };
    parts.push(R('bezel', screen.x - 8, screen.y - 8, screen.w + 16, screen.h + 16, 10));
    const cols = 4, rows = 4, gx = 10, gy = 9, kw = (w - 68 - gx * (cols - 1)) / cols, kh = 32, ky = screen.y + screen.h + 26;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) parts.push(R(c === cols - 1 ? 'accent' : 'key', bx + 34 + c * (kw + gx), ky + r * (kh + gy), kw, kh, 6, c === cols - 1 ? { o: 0.9 } : {}));
  } else {
    screen = { x: bx + 50, y: top + h / 2 - 52, w: w - 100, h: 104, r: 8 };
    parts.push(R('bezel', screen.x - 14, screen.y - 14, screen.w + 28, screen.h + 28, 16));
    parts.push(R('accent', screen.x - 14, screen.y - 30, screen.w + 28, 6, 3), R('accent', screen.x - 14, screen.y + screen.h + 24, screen.w + 28, 6, 3));
    parts.push(R('key', cx - 40, top + 30, 80, 10, 5), R('key', cx - 40, top + h - 40, 80, 10, 5));
  }
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, screen.r));
  return { w: W, h: H, radius: calc ? 34 : 70, outline: rr(bx, top, w, h, calc ? 34 : 70), screen, parts, mm: 38 };
}

// A round watch on a chain loop, crown at twelve.
function pocket() {
  const d = 380, W = d + 20, bx = 10, cx = bx + d / 2, top = 118, cy = top + d / 2, H = top + d + 10;
  const parts = [];
  parts.push(P('shellH', `${circle(cx, 44, 40)}${circle(cx, 44, 27)}`, { evenodd: true }));
  parts.push(R('shellH', cx - 22, 76, 44, 50, 8));
  parts.push(R('button', cx - 30, 70, 60, 20, 8));
  parts.push(C('shell', cx, cy, d / 2));
  parts.push(C('shellEdge', cx, cy, d / 2 - 2, { open: true }));
  parts.push(C('shellDark', cx, cy, d / 2 - 14, { o: 0.5 }));
  const sr = d / 2 - 30;
  parts.push(C('bezel', cx, cy, sr + 8));
  const screen = { x: cx - sr, y: cy - sr, w: sr * 2, h: sr * 2, r: sr };
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, sr));
  return { w: W, h: H, radius: d / 2, outline: circle(cx, cy, d / 2), screen, parts, mm: 48, color: 'gold' };
}

// Glasses seen from the front. The picture sits in the right lens, like a floating display.
function glasses() {
  const W = 900, H = 330, lw = 330, lh = 230, gap = 70, lx = (W - lw * 2 - gap) / 2, ly = 44, cx = W / 2;
  const lens = (x) => rr(x, ly, lw, lh, [60, 60, 110, 110]);
  const parts = [];
  parts.push(P('shellDark', `M${n(lx + 6)} ${n(ly + 34)}L0 ${n(ly + 12)}V${n(ly + 46)}L${n(lx + 6)} ${n(ly + 74)}Z`));
  parts.push(P('shellDark', `M${n(W - lx - 6)} ${n(ly + 34)}L${n(W)} ${n(ly + 12)}V${n(ly + 46)}L${n(W - lx - 6)} ${n(ly + 74)}Z`));
  parts.push(P('shell', `M${n(cx - gap / 2 - 8)} ${n(ly + 30)}Q${n(cx)} ${n(ly + 4)} ${n(cx + gap / 2 + 8)} ${n(ly + 30)}V${n(ly + 62)}Q${n(cx)} ${n(ly + 36)} ${n(cx - gap / 2 - 8)} ${n(ly + 62)}Z`));
  for (const x of [lx, lx + lw + gap]) {
    parts.push(P('shell', `${rr(x - 16, ly - 16, lw + 32, lh + 32, [72, 72, 124, 124])}${lens(x)}`, { evenodd: true }));
    parts.push(P('light', lens(x), { o: 0.16, not: ['line'] }));
    parts.push(P('hair', lens(x), { open: true, sw: 1.2 }));
  }
  parts.push(C('lens', lx + lw + gap + lw + 2, ly - 2, 6));
  const screen = { x: lx + lw + gap + 58, y: ly + 46, w: 214, h: 124, r: 14 };
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, screen.r, { o: 0.9 }));
  return { w: W, h: H, radius: 60, outline: `${rr(lx - 16, ly - 16, lw + 32, lh + 32, 90)}${rr(lx + lw + gap - 16, ly - 16, lw + 32, lh + 32, 90)}`, screen, parts, mm: 145, glare: false, color: 'black' };
}

// A headset seen from the front, with one wide visor.
function headset() {
  const W = 900, H = 470, bw = 760, bh = 400, bx = (W - bw) / 2, by = 36, cx = W / 2;
  const parts = [];
  parts.push(R('fabric', 0, by + bh * 0.3, 90, bh * 0.4, [30, 0, 0, 30]), R('fabric', W - 90, by + bh * 0.3, 90, bh * 0.4, [0, 30, 30, 0]));
  parts.push(R('button', cx + 150, by - 8, 90, 18, 8), C('button', cx - 190, by - 2, 16));
  parts.push(R('shell', bx, by, bw, bh, [150, 150, 190, 190]));
  parts.push(R('shellEdge', bx + 2, by + 2, bw - 4, bh - 4, [148, 148, 188, 188], { open: true }));
  const screen = { x: bx + 44, y: by + 50, w: bw - 88, h: bh - 110, r: [110, 110, 140, 140] };
  parts.push(R('bezel', screen.x - 14, screen.y - 14, screen.w + 28, screen.h + 28, [122, 122, 152, 152]));
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, screen.r));
  parts.push(P('shell', `M${n(cx - 62)} ${n(by + bh + 1)}Q${n(cx)} ${n(by + bh - 96)} ${n(cx + 62)} ${n(by + bh + 1)}Z`, { over: true }));
  for (const sx of [-1, 1]) parts.push(C('lens', cx + sx * (bw / 2 - 60), by + bh - 46, 9, { over: true }));
  return { w: W, h: H, radius: 150, outline: rr(bx, by, bw, bh, 160), screen, parts, mm: 190, color: 'white' };
}

const def = (id, name, params, extra = {}) => ({ id, name, family: 'wearable', colors: COLORS, tags: [], make: () => watch(params), ...extra });

export const wearables = [
  def('watch', 'Watch', {}, { tags: ['square', 'smartwatch'], note: 'Set the strap colour with the band option.' }),
  def('watch-round', 'Watch Round', { w: 330, h: 330, round: true, band: 9, bezel: 17, strap: 160 }, { tags: ['circle', 'smartwatch'] }),
  def('watch-sport', 'Watch Sport', { w: 320, h: 388, r: 84, band: 12, bezel: 14, sport: true, strap: 150 }, { tags: ['rugged', 'outdoor'], colors: ['titanium', 'graphite', 'black', 'silver'] }),
  def('band', 'Fitness Band', { w: 150, h: 340, r: 62, band: 6, bezel: 13, strap: 170 }, { tags: ['tracker', 'tall'], colors: ['black', 'graphite', 'pink', 'sky', 'sage', 'orange'] }),
  def('watch-diver', 'Watch Diver', { w: 350, h: 350, round: true, band: 34, bezel: 9, strap: 160, extra: diverTicks }, { tags: ['circle', 'tick bezel', 'classic'], colors: ['silver', 'graphite', 'gold', 'midnight', 'black'] }),
  def('watch-rugged', 'Watch Rugged', {}, { tags: ['octagon', 'outdoor', 'tough'], make: rugged, colors: ['graphite', 'black', 'forest', 'sand', 'orange'] }),
  def('watch-kids', 'Watch Kids', { w: 300, h: 300, r: 98, band: 32, bezel: 10, strap: 150, extra: kidsLens }, { tags: ['chunky', 'camera', 'playful'], colors: ['sky', 'pink', 'yellow', 'sage', 'orange', 'lilac'] }),
  def('watch-flat', 'Watch Flat', { w: 286, h: 344, r: 44, band: 5, bezel: 9, strap: 150, extra: leftKeys }, { tags: ['square', 'sharp', 'thin bezel'] }),
  def('watch-digital', 'Watch Digital', {}, { tags: ['retro', 'eighties', 'resin'], make: () => digital(false), colors: ['black', 'graphite', 'gold', 'silver', 'forest', 'red'], note: 'The small wide window takes a short banner better than a tall page.' }),
  def('watch-calculator', 'Watch Calculator', {}, { tags: ['retro', 'keypad', 'eighties'], make: () => digital(true), colors: ['black', 'graphite', 'silver', 'gold'] }),
  def('watch-pocket', 'Watch Pocket', {}, { tags: ['circle', 'chain', 'vintage'], make: pocket, colors: ['gold', 'silver', 'starlight', 'graphite', 'rose'] }),
  def('glasses', 'Smart Glasses', {}, { tags: ['lens', 'heads-up', 'display'], make: glasses, colors: ['black', 'graphite', 'walnut', 'sand', 'midnight', 'white'], note: 'The picture floats in the right lens.' }),
  def('headset', 'Headset', {}, { tags: ['visor', 'goggles', 'mixed reality'], make: headset, colors: ['white', 'graphite', 'silver', 'black', 'sky'] }),
];
void E;
