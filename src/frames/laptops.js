// Laptops, drawn front-on with the lid open.
import { R, C, P, n, rr } from '../shapes.js';

const COLORS = ['silver', 'graphite', 'midnight', 'starlight', 'gold', 'sky', 'black', 'white'];

export function laptop(p = {}) {
  const o = { sw: 1200, ratio: 16 / 10, side: 14, top: 14, bottom: 16, band: 3, r: 22, notch: false, cam: true, ext: 0.085, baseH: 30, baseR: 16, taper: 0, hinge: false, chinText: false, ...p };
  const sh = o.sw / o.ratio;
  const lidW = o.sw + (o.side + o.band) * 2;
  const lidH = sh + o.top + o.bottom + o.band;
  const W = lidW * (1 + o.ext * 2);
  const lx = (W - lidW) / 2, cx = W / 2;
  const H = lidH + o.baseH;
  const parts = [];
  parts.push(R('shell', lx, 0, lidW, lidH, [o.r, o.r, 5, 5]));
  parts.push(R('bezel', lx + o.band, o.band, lidW - o.band * 2, lidH - o.band, [o.r - o.band, o.r - o.band, 3, 3]));
  const sx = lx + o.band + o.side, sy = o.band + o.top;
  const sr = o.notch ? [o.r - o.band - 6, o.r - o.band - 6, 0, 0] : 0;
  parts.push(R('screen', sx, sy, o.sw, sh, sr));
  if (o.notch) {
    parts.push(R('cutout', cx - 78, sy - 0.6, 156, 28, [0, 0, 11, 11], { over: true }));
    parts.push(C('lens', cx, sy + 12, 4.4, { over: true }));
  } else if (o.cam) {
    parts.push(C('lens', cx, o.band + o.top / 2, Math.min(4.2, o.top * 0.24)));
  }
  if (o.hinge) parts.push(R('shellDark', lx + lidW * 0.08, lidH - 7, lidW * 0.84, 9, 3));
  // base
  const t = o.taper;
  const by = lidH, bh = o.baseH, br = o.baseR;
  parts.push(P('shellH', `M0 ${n(by)}H${n(W)}V${n(by + bh * 0.3)}Q${n(W - t * 0.2)} ${n(by + bh)} ${n(W - br - t)} ${n(by + bh)}H${n(br + t)}Q${n(t * 0.2)} ${n(by + bh)} 0 ${n(by + bh * 0.3)}Z`));
  parts.push(R('light', 0, by, W, 2.2, 0, { o: 0.55 }));
  parts.push(R('groove', cx - W * 0.075, by, W * 0.15, Math.min(10, bh * 0.36), [0, 0, 10, 10]));
  parts.push(R('shade', W * 0.02, by + bh - Math.min(7, bh * 0.25), W * 0.96, Math.min(7, bh * 0.25), [0, 0, br, br]));
  if (o.extra) o.extra({ parts, o, W, H, lx, lidW, lidH, cx, sx, sy, sh });
  return {
    w: W, h: H, radius: o.r,
    outline: `${R('x', lx, 0, lidW, lidH, [o.r, o.r, 0, 0]).d}${R('x', 0, by, W, bh, [0, 0, br, br]).d}`,
    ground: { cx: W / 2, cy: H, rx: W * 0.5, ry: H * 0.022 },
    screen: { x: sx, y: sy, w: o.sw, h: sh, r: sr }, parts, mm: 312, color: o.color || 'silver',
  };
}

const def = (id, name, params, extra = {}) => ({ id, name, family: 'laptop', colors: COLORS, tags: [], make: () => laptop(params), ...extra });

function gaming({ parts, W, lidH, o, cx }) {
  parts.push(R('led', cx - W * 0.2, lidH + o.baseH - 6, W * 0.4, 3, 1.5));
  parts.push(P('shellDark', `M${n(W * 0.03)} ${n(lidH + 6)}h${n(W * 0.1)}l-8 10h${n(-W * 0.1 + 16)}z`));
  parts.push(P('shellDark', `M${n(W * 0.97)} ${n(lidH + 6)}h${n(-W * 0.1)}l8 10h${n(W * 0.1 - 16)}z`));
}

function kickstand({ parts, W, lidH, o }) {
  // a keyboard cover lying flat in front of the tablet
  const i = parts.findIndex((q) => q.role === 'shellH');
  parts.splice(i, parts.length - i);
  const by = lidH + 4, bh = o.baseH - 4;
  parts.push(P('fabric', `M${n(W * 0.085)} ${n(by)}H${n(W * 0.915)}L${n(W)} ${n(by + bh)}H0Z`));
  parts.push(P('shade', `M${n(W * 0.085)} ${n(by)}H${n(W * 0.915)}l${n(W * 0.006)} 5H${n(W * 0.079)}Z`));
  const rows = 4, kx0 = W * 0.1, kx1 = W * 0.9;
  for (let r = 0; r < rows; r++) {
    const y0 = by + 8 + r * ((bh - 30) / rows), y1 = y0 + (bh - 30) / rows - 3;
    const grow = (y) => ((y - by) / bh) * W * 0.07;
    parts.push(P('keyDark', `M${n(kx0 - grow(y0))} ${n(y0)}H${n(kx1 + grow(y0))}L${n(kx1 + grow(y1))} ${n(y1)}H${n(kx0 - grow(y1))}Z`, { o: 0.55 }));
  }
}

// A keyboard deck seen from slightly above, in place of the thin front edge.
function deck(ctx, second) {
  const { parts, W, lidH, o, cx } = ctx;
  const i = parts.findIndex((q) => q.role === 'shellH');
  parts.splice(i, parts.length - i);
  const by = lidH + 3, lip = 12, bh = o.baseH - 3 - lip, a = W * 0.075;
  const xl = (y) => a * (1 - (y - by) / bh), xr = (y) => W - xl(y);
  const quad = (role, f0, f1, y0, y1, extra) => {
    const x = (f, y) => xl(y) + (xr(y) - xl(y)) * f;
    return P(role, `M${n(x(f0, y0))} ${n(y0)}L${n(x(f1, y0))} ${n(y0)}L${n(x(f1, y1))} ${n(y1)}L${n(x(f0, y1))} ${n(y1)}Z`, extra);
  };
  parts.push(P('shellH', `M${n(a)} ${n(by)}H${n(W - a)}L${n(W)} ${n(by + bh)}H0Z`));
  parts.push(R('shellDark', 0, by + bh - 1, W, lip + 1, [0, 0, 12, 12]));
  parts.push(R('light', 0, by + bh - 1, W, 2, 0, { o: 0.5 }));
  parts.push(R('groove', cx - W * 0.07, by + bh - 1, W * 0.14, 6, [0, 0, 6, 6]));
  let ky = by + bh * 0.07;
  if (second) {
    const y1 = by + bh * 0.46;
    parts.push(quad('screen', 0.035, 0.965, ky, y1));
    parts.push(quad('light', 0.035, 0.965, ky, y1, { o: 0.07 }));
    ky = y1 + bh * 0.05;
  }
  const kEnd = by + bh * (second ? 0.95 : 0.62), rows = second ? 4 : 5, rh = (kEnd - ky) / rows;
  const kl = second ? 0.035 : 0.06, kr = second ? 0.66 : 0.94;
  for (let r = 0; r < rows; r++) {
    const y0 = ky + r * rh, y1 = y0 + rh * 0.8, cols = second ? 11 : 14;
    const step = (kr - kl) / cols;
    for (let c = 0; c < cols; c++) {
      if (r === rows - 1 && c > 2 && c < (second ? 7 : 9)) {
        if (c === 3) parts.push(quad('keyDark', kl + c * step, kl + (second ? 7 : 9) * step - step * 0.16, y0, y1));
        continue;
      }
      parts.push(quad('keyDark', kl + c * step, kl + (c + 1) * step - step * 0.16, y0, y1));
    }
  }
  if (second) parts.push(quad('key', 0.7, 0.965, ky, kEnd - rh * 0.2));
  else parts.push(quad('key', 0.36, 0.64, by + bh * 0.67, by + bh * 0.95));
}

// The deck is wider at the front, so the shadow follows the lid and then the wedge.
function withDeck(params, second) {
  const s = laptop({ ...params, extra: (ctx) => deck(ctx, second) });
  const lidW = s.w / (1 + params.ext * 2), lx = (s.w - lidW) / 2, lidH = s.h - params.baseH, a = s.w * 0.075;
  return { ...s, outline: `${rr(lx, 0, lidW, lidH, [params.r, params.r, 0, 0])}M${n(a)} ${n(lidH)}H${n(s.w - a)}L${n(s.w)} ${n(s.h)}H0Z` };
}

function workstation({ parts, W, lidH, o }) {
  const y = lidH + o.baseH * 0.34;
  for (let k = 0; k < 7; k++) {
    parts.push(R('groove', W * 0.045 + k * 15, y, 8, o.baseH * 0.36, 3));
    parts.push(R('groove', W * 0.955 - 8 - k * 15, y, 8, o.baseH * 0.36, 3));
  }
  parts.push(R('accent', W / 2 - 5, lidH - 22, 10, 10, 5));
  parts.push(C('led', W * 0.62, lidH + o.baseH * 0.5, 3), C('led', W * 0.635, lidH + o.baseH * 0.5, 3));
}

function retro({ parts, W, lidH, o, cx, lx, lidW }) {
  parts.find((q) => q.role === 'bezel').role = 'face';
  parts.push(R('key', cx - 44, 0, 88, 20, [0, 0, 8, 8]));
  parts.push(R('groove', lx + lidW - 210, lidH - 58, 150, 22, 6));
  for (let k = 0; k < 3; k++) parts.push(C('led', lx + lidW - 186 + k * 28, lidH - 47, 4.5));
  parts.push(R('key', lx + 62, lidH - 60, 120, 26, 5));
  const y = lidH + o.baseH * 0.4;
  parts.push(R('groove', W * 0.6, y, W * 0.24, 12, 4), R('key', W * 0.86, y - 3, 30, 18, 4));
  parts.push(R('groove', W * 0.08, y - 6, 70, 24, 4), R('groove', W * 0.08 + 86, y - 6, 40, 24, 4));
}

function guards({ parts, W, lidH, o, cx, lx, lidW }) {
  const arm = 104, t = 22;
  const corner = (x, y, fx, fy) => {
    parts.push(R('shellDark', fx ? x - arm : x, fy ? y - t : y, arm, t, 6));
    parts.push(R('shellDark', fx ? x - t : x, fy ? y - arm : y, t, arm, 6));
  };
  corner(lx, 0, false, false); corner(lx + lidW, 0, true, false);
  corner(lx, lidH, false, true); corner(lx + lidW, lidH, true, true);
  parts.push(R('key', cx - 46, 0, 92, 20, [0, 0, 8, 8]));
  const by = lidH + o.baseH;
  parts.push(P('shellDark', `${rr(cx - 190, by - 14, 380, 52, 20)}${rr(cx - 150, by - 14, 300, 26, 10)}`, { evenodd: true }));
  for (const x of [W * 0.03, W * 0.97 - 60]) parts.push(R('shellDark', x, lidH + 8, 60, o.baseH - 16, 6));
}

function ruggedLaptop() {
  const s = laptop({ sw: 1100, ratio: 16 / 10, side: 34, top: 34, bottom: 44, band: 6, r: 16, baseH: 62, baseR: 6, ext: 0.035, hinge: true, cam: true, color: 'graphite', extra: guards });
  return { ...s, h: s.h + 38, ground: { ...s.ground, cy: s.h + 38 } };
}

export const laptops = [
  def('laptop', 'Laptop', {}, { tags: ['thin', 'modern'], note: 'A thin aluminium laptop with an even bezel.' }),
  def('laptop-notch', 'Laptop Notch', { sw: 1260, ratio: 1.547, side: 11, top: 11, bottom: 13, notch: true, r: 24, baseH: 32 }, { tags: ['notch', 'pro'] }),
  def('laptop-pro', 'Laptop Pro', { sw: 1340, ratio: 1.547, side: 11, top: 11, bottom: 13, notch: true, r: 24, baseH: 38, baseR: 12, color: 'graphite' }, { tags: ['notch', 'large', 'dark'] }),
  def('laptop-air', 'Laptop Air', { sw: 1160, side: 13, top: 13, bottom: 15, baseH: 24, baseR: 12, taper: 60, r: 20 }, { tags: ['wedge', 'light'] }),
  def('laptop-lite', 'Laptop Lite', { sw: 1080, ratio: 3 / 2, side: 26, top: 26, bottom: 30, r: 30, baseH: 34, baseR: 22, ext: 0.06, color: 'sky' }, { tags: ['3:2', 'friendly', 'school'], colors: ['sky', 'sage', 'rose', 'yellow', 'silver', 'white'] }),
  def('laptop-classic', 'Laptop Classic', { sw: 1100, ratio: 16 / 9, side: 34, top: 36, bottom: 58, r: 16, band: 4, baseH: 46, baseR: 10, ext: 0.05, hinge: true, color: 'graphite' }, { tags: ['thick bezel', 'office', 'older'] }),
  def('laptop-gaming', 'Laptop Gaming', { sw: 1240, ratio: 16 / 9, side: 12, top: 14, bottom: 40, r: 8, baseH: 44, baseR: 6, ext: 0.07, hinge: true, color: 'black', extra: gaming }, { tags: ['angular', 'light strip'], colors: ['black', 'graphite', 'red', 'purple'] }),
  def('laptop-detach', 'Laptop Detachable', { sw: 1180, ratio: 3 / 2, side: 26, top: 26, bottom: 23, r: 26, baseH: 150, ext: 0.0, color: 'graphite', extra: kickstand }, { tags: ['2-in-1', 'keyboard cover'] }),
  def('laptop-ultra', 'Laptop Ultra', { sw: 1240, side: 6, top: 6, bottom: 9, band: 2.5, r: 16, cam: false, baseH: 22, baseR: 10, taper: 34, ext: 0.07 }, { tags: ['borderless', 'thin bezel', 'light'], note: 'Almost no bezel on any side.' }),
  def('laptop-workstation', 'Laptop Workstation', { sw: 1300, side: 18, top: 20, bottom: 36, band: 4, r: 10, baseH: 78, baseR: 8, ext: 0.03, hinge: true, color: 'black', extra: workstation }, { tags: ['thick', 'business', 'vents'], colors: ['black', 'graphite', 'silver'] }),
  def('laptop-retro', 'Laptop Retro', { sw: 900, ratio: 4 / 3, side: 74, top: 66, bottom: 100, band: 5, r: 18, baseH: 100, baseR: 10, ext: 0.02, hinge: true, cam: false, color: 'beige', extra: retro }, { tags: ['4:3', 'nineties', 'chunky'], colors: ['beige', 'sand', 'graphite', 'black'] }),
  def('laptop-netbook', 'Laptop Netbook', { sw: 820, ratio: 1024 / 600, side: 46, top: 40, bottom: 52, band: 4, r: 32, baseH: 46, baseR: 28, ext: 0.025, hinge: true, color: 'white' }, { tags: ['small', 'rounded', 'travel'], colors: ['white', 'pink', 'sky', 'red', 'black', 'yellow'] }),
  def('laptop-open', 'Laptop Open', {}, { make: () => withDeck({ sw: 1200, side: 12, top: 12, bottom: 14, r: 20, baseH: 330, ext: 0.09 }, false), tags: ['keyboard', 'from above', 'deck'], note: 'Seen from a little above, so the keyboard and trackpad show.' }),
  def('laptop-duo', 'Laptop Duo', {}, { make: () => withDeck({ sw: 1200, side: 12, top: 12, bottom: 14, r: 18, baseH: 360, ext: 0.09, color: 'graphite' }, true), tags: ['two screens', 'creator', 'deck'], note: 'A second display sits above the keyboard. Your picture goes on the main screen.' }),
  def('laptop-rugged', 'Laptop Rugged', {}, { tags: ['tough', 'field', 'handle'], make: ruggedLaptop, colors: ['graphite', 'black', 'forest', 'sand'] }),
];
