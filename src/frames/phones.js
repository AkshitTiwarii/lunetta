// Phones. One generator, many presets. Nothing here copies a real model:
// each phone is described by a few numbers, so new shapes are one line away.
import { R, C, P, L, n, rr } from '../shapes.js';

const COLORS = ['graphite', 'silver', 'titanium', 'midnight', 'starlight', 'gold', 'sky', 'sage', 'lilac', 'rose', 'red', 'black', 'white'];

export function phone(p = {}) {
  const o = { w: 430, h: 884, r: 68, band: 5, bezel: 12, side: null, top: 0, chin: 0, cutout: 'island', buttons: 'modern', sr: null, home: false, crease: null, face: false, cam: null, ...p };
  const k = o.w / 430;
  const bp = o.buttons === 'none' ? 0 : 4;
  const W = o.w + bp * 2, H = o.h, bx = bp;
  const side = o.side ?? o.bezel;
  const parts = [];
  const ky = H / 884;
  const btn = (sideName, y, h) => parts.push(R('button', sideName === 'l' ? bx - 3.2 : bx + o.w - 2.8, y * ky, 6, h * ky, 2.4));
  if (o.buttons === 'modern') { btn('l', 150, 30); btn('l', 212, 56); btn('l', 284, 56); btn('r', 238, 92); }
  if (o.buttons === 'classic') { btn('l', 112, 28); btn('l', 172, 48); btn('l', 234, 48); btn('r', 152, 64); }
  if (o.buttons === 'android') { btn('r', 176, 104); btn('r', 314, 54); }
  if (o.buttons === 'tablet') { parts.push(R('button', bx + o.w - 120 * k, -3.2, 70 * k, 6, 2.4)); btn('r', 70, 46); btn('r', 124, 46); }
  if (o.buttons === 'top') { parts.push(R('button', bx + o.w - 110 * k, -3.2, 56 * k, 6, 2.4)); btn('r', 150, 44); btn('r', 204, 44); }

  parts.push(R('shell', bx, 0, o.w, H, o.r));
  parts.push(R('shellEdge', bx + 1.7, 1.7, o.w - 3.4, H - 3.4, o.r - 1.7, { open: true }));
  parts.push(R(o.face ? 'face' : 'bezel', bx + o.band, o.band, o.w - o.band * 2, H - o.band * 2, o.r - o.band));

  const sx = bx + o.band + side;
  const sy = o.band + o.bezel + o.top;
  const sw = o.w - (o.band + side) * 2;
  const sh = H - (o.band + o.bezel) * 2 - o.top - o.chin;
  const sr = o.sr ?? Math.max(o.r - o.band - Math.min(side, o.bezel), 6);
  parts.push(R('screen', sx, sy, sw, sh, sr));
  const cx = bx + o.w / 2;

  if (o.cutout === 'island') {
    const pw = 122 * k, ph = 35 * k, y = sy + 12 * k;
    parts.push(R('cutout', cx - pw / 2, y, pw, ph, ph / 2, { over: true }));
    parts.push(C('lens', cx + pw / 2 - ph / 2 - 1, y + ph / 2, ph * 0.24, { over: true }));
  } else if (o.cutout === 'notch') {
    const nw = sw * 0.47, nh = 32 * k, e = 9 * k, b = 21 * k, x0 = cx - nw / 2, x1 = cx + nw / 2, t = sy - 0.6;
    parts.push(P('cutout', `M${n(x0 - e)} ${n(t)}Q${n(x0)} ${n(t)} ${n(x0)} ${n(t + e)}V${n(t + nh - b)}Q${n(x0)} ${n(t + nh)} ${n(x0 + b)} ${n(t + nh)}H${n(x1 - b)}Q${n(x1)} ${n(t + nh)} ${n(x1)} ${n(t + nh - b)}V${n(t + e)}Q${n(x1)} ${n(t)} ${n(x1 + e)} ${n(t)}Z`, { over: true }));
    parts.push(R('light', cx - 26 * k, t + 9 * k, 52 * k, 6 * k, 3 * k, { over: true, o: 0.25 }));
    parts.push(C('lens', cx + 44 * k, t + 12 * k, 5.2 * k, { over: true }));
  } else if (o.cutout === 'drop') {
    const t = sy - 0.6, r = 15 * k;
    parts.push(P('cutout', `M${n(cx - r * 2.3)} ${n(t)}C${n(cx - r * 1.2)} ${n(t)} ${n(cx - r * 1.1)} ${n(t + r * 1.5)} ${n(cx)} ${n(t + r * 1.5)}C${n(cx + r * 1.1)} ${n(t + r * 1.5)} ${n(cx + r * 1.2)} ${n(t)} ${n(cx + r * 2.3)} ${n(t)}Z`, { over: true }));
    parts.push(C('lens', cx, t + r * 0.62, 5 * k, { over: true }));
  } else if (o.cutout === 'punch' || o.cutout === 'corner') {
    const px = o.cutout === 'corner' ? sx + 40 * k : cx, py = sy + 27 * k;
    parts.push(C('cutout', px, py, 11.5 * k, { over: true }));
    parts.push(C('lens', px, py, 5 * k, { over: true }));
  }

  if (o.top > 40) {
    const my = o.band + o.bezel + o.top / 2;
    parts.push(R('groove', cx - 32 * k, my - 3.5, 64 * k, 7, 3.5, { only: ['clay'] }));
    parts.push(R('light', cx - 32 * k, my - 3.5, 64 * k, 7, 3.5, { o: 0.22 }));
    parts.push(C('lens', cx - 62 * k, my, 5.5 * k));
  } else if (o.top > 14 && o.cutout === 'none') {
    parts.push(C('lens', cx, o.band + o.bezel + o.top / 2 - 2, 4.5 * k));
  }
  if (o.cam === 'top') parts.push(C('lens', cx, o.band + o.bezel / 2, Math.min(4.6, o.bezel * 0.22)));
  if (o.cam === 'side') parts.push(C('lens', bx + o.w - o.band - side / 2, H / 2, Math.min(4.6, side * 0.22)));
  if (o.home) {
    const hy = H - o.band - o.bezel - o.chin / 2;
    parts.push(C('home', cx, hy, Math.min(27 * k, o.chin * 0.34)));
  }
  if (o.crease === 'v') parts.push(L('hair', cx, sy, cx, sy + sh, { over: true, sw: 1.4 }));
  if (o.crease === 'h') parts.push(L('hair', sx, sy + sh / 2, sx + sw, sy + sh / 2, { over: true, sw: 1.4 }));
  if (o.extra) o.extra({ parts, o, bx, W, H, sx, sy, sw, sh, cx, k });

  return { w: W, h: H, radius: o.r, screen: { x: sx, y: sy, w: sw, h: sh, r: sr }, parts, mm: o.mm || 72 };
}

export const slab = phone;

// Moves every part by dx and dy. Used when something sticks out past the body, such as an antenna.
export function move(parts, dx, dy) {
  const shift = (d) => d.replace(/([MLHVAQCTS])([^MLHVAQCTSZmlhvaqctsz]*)/g, (_m, c, args) => {
    const v = (args.match(/-?\d*\.?\d+(?:e-?\d+)?/g) || []).map(Number);
    const out = [];
    if (c === 'H') v.forEach((x) => out.push(x + dx));
    else if (c === 'V') v.forEach((y) => out.push(y + dy));
    else if (c === 'A') for (let i = 0; i < v.length; i += 7) out.push(v[i], v[i + 1], v[i + 2], v[i + 3], v[i + 4], v[i + 5] + dx, v[i + 6] + dy);
    else for (let i = 0; i < v.length; i += 2) out.push(v[i] + dx, v[i + 1] + dy);
    return c + out.map(n).join(' ');
  });
  for (const p of parts) {
    if (p.d) p.d = shift(p.d);
    if (p.text != null) { p.x += dx; p.y += dy; }
  }
}

// Adds room around a finished spec, so parts drawn outside the body stay inside the picture.
export function grow(spec, { l = 0, t = 0, r = 0, b = 0 } = {}) {
  const outline = spec.outline || rr(0, 0, spec.w, spec.h, spec.radius || 0);
  const probe = [{ d: outline }];
  move(spec.parts, l, t);
  move(probe, l, t);
  const s = spec.screen;
  return { ...spec, w: spec.w + l + r, h: spec.h + t + b, outline: probe[0].d, screen: { ...s, x: s.x + l, y: s.y + t } };
}

// Gives a finished spec a new screen rectangle.
export function reframe(spec, x, y, w, h, r = 0) {
  const i = spec.parts.findIndex((p) => p.role === 'screen');
  spec.parts[i] = R('screen', x, y, w, h, r);
  spec.screen = { x, y, w, h, r };
  return spec;
}

const def = (id, name, params, extra = {}) => ({
  id, name, family: 'phone', rotatable: true, colors: COLORS, tags: [], make: () => phone(params), ...extra,
});

function keypad({ parts, bx, o, sy, sh, cx }) {
  const top = sy + sh + 34, kw = 62, kh = 34, gx = 14, gy = 13;
  parts.push(R('groove', cx - 46, top, 92, 46, 23));
  parts.push(R('key', cx - 20, top + 9, 40, 28, 14));
  parts.push(R('key', bx + 28, top + 4, 58, 30, 15));
  parts.push(R('key', bx + o.w - 86, top + 4, 58, 30, 15));
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
    parts.push(R('key', cx - (kw * 3 + gx * 2) / 2 + c * (kw + gx), top + 66 + r * (kh + gy), kw, kh, 12));
  }
}

function qwerty({ parts, bx, o, sy, sh }) {
  const top = sy + sh + 22, cols = 10, gx = 5, kw = (o.w - 44 - gx * (cols - 1)) / cols, kh = 30, gy = 8;
  for (let r = 0; r < 4; r++) for (let c = 0; c < cols; c++) {
    if (r === 3 && c > 2 && c < 7) { if (c === 3) parts.push(R('key', bx + 22 + c * (kw + gx), top + r * (kh + gy), kw * 4 + gx * 3, kh, 7)); continue; }
    parts.push(R('key', bx + 22 + c * (kw + gx), top + r * (kh + gy), kw, kh, 7));
  }
}

function bumpers({ parts, bx, o, H }) {
  const i = parts.findIndex((p) => p.role === 'shell');
  parts.splice(i, 0,
    R('shellDark', bx - 5, H * 0.3, 12, H * 0.4, 6),
    R('shellDark', bx + o.w - 7, H * 0.3, 12, H * 0.4, 6));
  for (const [x, y] of [[bx + 9, 62], [bx + o.w - 9, 62], [bx + 9, H - 62], [bx + o.w - 9, H - 62]]) parts.push(C('groove', x, y, 3.6));
  parts.push(R('groove', bx + o.w / 2 - 34, H - 21, 68, 5, 2.5));
}

const behind = (parts, ...items) => parts.splice(parts.findIndex((p) => p.role === 'shell'), 0, ...items);

function dualPunch({ parts, sx, sy, k }) {
  const x = sx + 24 * k, y = sy + 15 * k, w = 64 * k, h = 27 * k;
  parts.push(R('cutout', x, y, w, h, h / 2, { over: true }));
  parts.push(C('lens', x + h / 2, y + h / 2, 5 * k, { over: true }), C('lens', x + w - h / 2, y + h / 2, 5 * k, { over: true }));
}

function spine({ parts, bx, H }) {
  behind(parts, R('shellDark', bx - 9, 10, 24, H - 20, 9));
}

function twoCreases({ parts, sx, sy, sw, sh }) {
  for (const f of [1 / 3, 2 / 3]) parts.push(L('hair', sx + sw * f, sy, sx + sw * f, sy + sh, { over: true, sw: 1.4 }));
  parts.push(C('cutout', sx + 44, sy + 42, 13, { over: true }), C('lens', sx + 44, sy + 42, 5.6, { over: true }));
}

function coverCameras({ parts, bx, o, sx, sy, sw, sh }) {
  behind(parts, R('shellDark', bx + 76, -6, o.w - 152, 14, 5));
  const x = sx + sw - 52, y = sy + sh - 52;
  for (const cx of [x, x - 78]) {
    parts.push(C('cutout', cx, y, 30, { over: true }), C('lens', cx, y, 15, { over: true }));
  }
}

function popup({ parts, bx, o }) {
  const x = bx + o.w - 152;
  behind(parts, R('shell', x, -36, 70, 80, 15), R('cutout', x + 12, -26, 46, 24, 12), C('lens', x + 35, -14, 7));
}

function gamer({ parts, bx, o, H, cx }) {
  const i = parts.findIndex((p) => p.role === 'lens');
  if (i >= 0) parts.splice(i, 1);
  const ty = o.band + o.bezel + o.top / 2, by = H - ty;
  for (const y of [ty, by]) parts.push(R('key', cx - 60, y - 3.5, 120, 7, 3.5));
  parts.push(C('lens', cx + 96, ty, 5.4));
  behind(parts, R('accent', bx + o.w - 4, 56, 9, 96, 3), R('accent', bx + o.w - 4, H - 152, 9, 96, 3), R('accent', bx - 5, H * 0.44, 9, H * 0.12, 3));
  parts.push(P('accent', `M${n(bx + o.w / 2 - 30)} ${n(H - 5)}h60l-7 -3.4h-46z`, { not: ['line'] }));
}

function touchKeys({ parts, o, H, cx }) {
  const y = H - o.band - o.bezel - o.chin / 2 + 4;
  parts.push(C('home', cx, y, 10));
  parts.push(R('home', cx - 86, y - 9, 18, 18, 4));
  parts.push(P('home', `M${n(cx + 68)} ${n(y)}l17 -10v20z`));
}

function slider() {
  const tray = 262;
  const spec = phone({
    w: 396, h: 610, r: 42, band: 5, bezel: 13, top: 30, chin: 74, cutout: 'none', buttons: 'none', sr: 6, face: true, mm: 52,
    extra: ({ parts, bx, o, H, cx }) => {
      const kw = 88, kh = 40, gx = 16, gy = 13, top = H + 22;
      const keys = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) keys.push(R('key', cx - (kw * 3 + gx * 2) / 2 + c * (kw + gx), top + r * (kh + gy), kw, kh, 13));
      const ty = H - 22, tb = H + tray;
      behind(parts, P('shell', `M${n(bx + 5)} ${n(ty)}V${n(tb - 46)}A46 46 0 0 0 ${n(bx + 51)} ${n(tb)}H${n(bx + o.w - 51)}A46 46 0 0 0 ${n(bx + o.w - 5)} ${n(tb - 46)}V${n(ty)}`, { only: ['line'], open: true }));
      behind(parts, R('shell', bx + 5, H - 80, o.w - 10, tray + 80, [0, 0, 46, 46], { not: ['line'] }), R('face', bx + 12, H - 80, o.w - 24, tray + 72, [0, 0, 40, 40]), ...keys);
      const y = H - o.band - o.bezel - o.chin / 2;
      parts.push(R('groove', cx - 50, y - 24, 100, 48, 24), R('key', cx - 24, y - 15, 48, 30, 15));
      parts.push(R('key', bx + 30, y - 14, 70, 28, 14), R('key', bx + o.w - 100, y - 14, 70, 28, 14));
    },
  });
  return { ...spec, h: spec.h + tray, outline: rr(0, 0, spec.w, spec.h + tray, 44) };
}

function clamshell() {
  const w = 336, top = 438, gap = 22, low = 452;
  const spec = phone({
    w, h: top, r: 56, band: 5, bezel: 20, top: 46, chin: 12, cutout: 'none', buttons: 'none', sr: 8, face: true, mm: 50,
    extra: ({ parts, bx, o, H, cx }) => {
      behind(parts, R('shellDark', bx + 26, H - 16, o.w - 52, gap + 32, 14));
      const y0 = H + gap;
      parts.push(R('shell', bx, y0, o.w, low, 56));
      parts.push(R('shellEdge', bx + 1.7, y0 + 1.7, o.w - 3.4, low - 3.4, 54.3, { open: true }));
      parts.push(R('face', bx + o.band, y0 + o.band, o.w - o.band * 2, low - o.band * 2, 51));
      keypad({ parts, bx, o, sy: y0, sh: 0, cx });
      parts.push(R('groove', cx - 22, y0 + low - 34, 44, 6, 3));
    },
  });
  const H = top + gap + low;
  return { ...spec, h: H, outline: `${rr(0, 0, spec.w, top, 56)}${rr(0, top + gap, spec.w, low, 56)}` };
}

function sideSlider() {
  const W = 900, lid = 424, H = 596, r = 46;
  const parts = [];
  parts.push(R('shell', 6, 150, W - 12, H - 150, r, { not: ['line'] }));
  parts.push(P('shell', `M6 401V${n(H - r)}A${r} ${r} 0 0 0 ${n(6 + r)} ${n(H)}H${n(W - 6 - r)}A${r} ${r} 0 0 0 ${n(W - 6)} ${n(H - r)}V401`, { only: ['line'], open: true }));
  parts.push(R('face', 13, 157, W - 26, H - 164, r - 7));
  const cols = 11, gx = 9, kw = (W - 110 - gx * (cols - 1)) / cols, kh = 34, gy = 9, top = lid + 16;
  for (let row = 0; row < 3; row++) for (let c = 0; c < cols; c++) {
    if (row === 2 && c > 2 && c < 7) { if (c === 3) parts.push(R('key', 55 + c * (kw + gx), top + row * (kh + gy), kw * 4 + gx * 3, kh, 9)); continue; }
    parts.push(R('key', 55 + c * (kw + gx), top + row * (kh + gy), kw, kh, 9));
  }
  parts.push(R('shell', 0, 0, W, lid, r));
  parts.push(R('shellEdge', 1.7, 1.7, W - 3.4, lid - 3.4, r - 1.7, { open: true }));
  parts.push(R('face', 5, 5, W - 10, lid - 10, r - 5));
  const screen = { x: 96, y: 22, w: W - 192, h: lid - 44, r: 8 };
  parts.push(R('screen', screen.x, screen.y, screen.w, screen.h, screen.r));
  parts.push(R('key', 42, lid / 2 - 40, 12, 80, 6), C('lens', 48, lid / 2 - 70, 5));
  parts.push(C('home', W - 48, lid / 2, 21), R('key', W - 60, lid / 2 + 44, 24, 10, 5), R('key', W - 60, lid / 2 - 54, 24, 10, 5));
  return { w: W, h: H, radius: r, screen, parts, mm: 118 };
}

function radio() {
  const spec = phone({
    w: 372, h: 800, r: 36, band: 12, bezel: 14, cutout: 'none', buttons: 'none', sr: 8, face: true, mm: 62,
    extra: ({ parts, bx, o, cx }) => {
      behind(parts, R('shellDark', bx + 44, -150, 44, 190, 16), R('shellDark', bx + o.w - 128, -30, 62, 60, 12), R('accent', bx - 8, 196, 14, 118, 6), R('shellDark', bx - 6, 330, 12, 56, 5));
      for (let i = 0; i < 5; i++) parts.push(R('key', cx - 86, 46 + i * 15, 172, 6, 3));
      keypad({ parts, bx, o, sy: 420, sh: 0, cx });
    },
  });
  reframe(spec, 4 + 12 + 22, 140, 372 - 68, 262, 8);
  return grow(spec, { t: 152, l: 6 });
}

export const phones = [
  def('phone', 'Phone', {}, { tags: ['island', 'modern', 'flagship'], note: 'A current flagship shape with a pill cutout.' }),
  def('phone-max', 'Phone Max', { w: 462, h: 956, r: 72, mm: 78 }, { tags: ['island', 'large'] }),
  def('phone-mini', 'Phone Mini', { w: 384, h: 780, r: 60, cutout: 'notch', mm: 64 }, { tags: ['notch', 'small'] }),
  def('phone-notch', 'Phone Notch', { r: 64, bezel: 13, cutout: 'notch', buttons: 'classic' }, { tags: ['notch'] }),
  def('phone-punch', 'Phone Punch', { w: 426, h: 902, r: 54, band: 4, bezel: 9, cutout: 'punch', buttons: 'android' }, { tags: ['android', 'hole'] }),
  def('phone-corner', 'Phone Corner', { w: 426, h: 898, r: 46, band: 4, bezel: 10, cutout: 'corner', buttons: 'android' }, { tags: ['android', 'hole'] }),
  def('phone-drop', 'Phone Drop', { w: 424, h: 890, r: 42, band: 4, bezel: 9, chin: 10, cutout: 'drop', buttons: 'android' }, { tags: ['android', 'teardrop'] }),
  def('phone-bare', 'Phone Bare', { r: 62, bezel: 10, cutout: 'none' }, { tags: ['no cutout', 'clean'] }),
  def('phone-slab', 'Phone Slab', { w: 430, h: 900, r: 26, band: 5, bezel: 9, cutout: 'punch', buttons: 'android', sr: 14 }, { tags: ['android', 'square', 'note'] }),
  def('phone-edge', 'Phone Edge', { w: 420, h: 910, r: 50, band: 4, bezel: 9, side: 2.5, cutout: 'punch', buttons: 'android', sr: 40 }, { tags: ['android', 'curved'] }),
  def('phone-chin', 'Phone Chin', { w: 420, h: 868, r: 44, band: 4, bezel: 8, top: 26, chin: 46, cutout: 'none', buttons: 'android', sr: 22 }, { tags: ['android', 'older'] }),
  def('phone-classic', 'Phone Classic', { w: 414, h: 846, r: 62, band: 5, bezel: 10, top: 92, chin: 92, cutout: 'none', buttons: 'classic', sr: 3, home: true }, { tags: ['home button', 'older'] }),
  def('phone-classic-mini', 'Phone Classic Mini', { w: 372, h: 780, r: 54, band: 5, bezel: 10, top: 96, chin: 96, cutout: 'none', buttons: 'top', sr: 3, home: true, mm: 59 }, { tags: ['home button', 'small', 'older'] }),
  def('phone-fold', 'Phone Fold', { w: 768, h: 868, r: 44, band: 5, bezel: 11, cutout: 'corner', buttons: 'android', crease: 'v', mm: 130 }, { tags: ['foldable', 'open'] }),
  def('phone-flip', 'Phone Flip', { w: 404, h: 968, r: 56, band: 5, bezel: 10, cutout: 'punch', buttons: 'android', crease: 'h' }, { tags: ['foldable', 'tall'] }),
  def('phone-rugged', 'Phone Rugged', { w: 440, h: 900, r: 40, band: 15, bezel: 13, top: 14, chin: 22, cutout: 'none', buttons: 'android', sr: 12, face: true, extra: bumpers }, { tags: ['tough', 'outdoor'], colors: ['graphite', 'forest', 'orange', 'yellow', 'black'] }),
  def('phone-keys', 'Phone Keys', { w: 400, h: 760, r: 44, band: 5, bezel: 12, top: 18, chin: 190, cutout: 'none', buttons: 'android', sr: 8, face: true, extra: qwerty }, { tags: ['keyboard', 'retro'] }),
  def('phone-retro', 'Phone Retro', { w: 310, h: 720, r: 70, band: 6, bezel: 26, top: 44, chin: 356, cutout: 'none', buttons: 'none', sr: 12, face: true, extra: keypad, mm: 50 }, { tags: ['keypad', 'candybar', 'retro'], colors: ['midnight', 'red', 'yellow', 'teal', 'silver', 'black'] }),
  def('phone-tall', 'Phone Tall', { w: 392, h: 968, r: 42, band: 4, bezel: 10, top: 30, chin: 30, cutout: 'none', buttons: 'android', sr: 6 }, { tags: ['21:9', 'cinema', 'narrow'] }),
  def('phone-dual', 'Phone Dual Punch', { w: 428, h: 908, r: 56, band: 4, bezel: 9, cutout: 'none', buttons: 'android', extra: dualPunch }, { tags: ['android', 'two cameras', 'hole'] }),
  def('phone-boxy', 'Phone Boxy', { w: 420, h: 880, r: 15, band: 7, bezel: 9, top: 18, chin: 18, cutout: 'none', buttons: 'android', sr: 3 }, { tags: ['square', 'angular', 'sharp'] }),
  def('phone-fold-cover', 'Phone Fold Cover', { w: 344, h: 900, r: 32, band: 4, bezel: 9, cutout: 'punch', buttons: 'android', sr: 20, extra: spine, mm: 62 }, { tags: ['foldable', 'closed', 'narrow'], make: () => grow(phone({ w: 344, h: 900, r: 32, band: 4, bezel: 9, cutout: 'punch', buttons: 'android', sr: 20, extra: spine, mm: 62 }), { l: 7 }), note: 'The outer screen of a folding phone, with the hinge on the left.' }),
  def('phone-trifold', 'Phone Trifold', { w: 1136, h: 868, r: 44, band: 5, bezel: 11, cutout: 'none', buttons: 'android', extra: twoCreases, mm: 200 }, { tags: ['foldable', 'open', 'wide'] }),
  def('phone-flip-closed', 'Phone Flip Closed', {}, { tags: ['foldable', 'closed', 'cover screen', 'square'], rotatable: false, make: () => grow(phone({ w: 430, h: 444, r: 62, band: 5, bezel: 12, cutout: 'none', buttons: 'android', sr: 48, extra: coverCameras, mm: 72 }), { t: 8 }), note: 'The cover screen of a flip phone, folded shut.' }),
  def('phone-slider', 'Phone Slider', {}, { tags: ['keypad', 'retro', 'slide'], rotatable: false, make: slider, colors: ['silver', 'black', 'red', 'pink', 'midnight', 'white'] }),
  def('phone-clamshell', 'Phone Clamshell', {}, { tags: ['keypad', 'retro', 'flip', 'open'], rotatable: false, make: clamshell, colors: ['silver', 'pink', 'black', 'red', 'midnight', 'gold'] }),
  def('phone-side-slider', 'Phone Side Slider', {}, { tags: ['keyboard', 'retro', 'landscape', 'messenger'], rotatable: false, make: sideSlider, colors: ['graphite', 'silver', 'white', 'midnight', 'red'] }),
  def('phone-popup', 'Phone Pop-up', {}, { tags: ['android', 'no cutout', 'camera'], make: () => grow(phone({ w: 426, h: 910, r: 52, band: 4, bezel: 8, cutout: 'none', buttons: 'android', extra: popup }), { t: 38 }), note: 'The selfie camera rises out of the top edge, so the screen has no cutout.' }),
  def('phone-gaming', 'Phone Gaming', { w: 440, h: 968, r: 32, band: 6, bezel: 9, top: 34, chin: 34, cutout: 'none', buttons: 'android', sr: 10, face: true, extra: gamer }, { tags: ['angular', 'triggers', 'speakers'], colors: ['black', 'graphite', 'red', 'purple', 'white'], note: 'Set the accent option to change the colour of the triggers.' }),
  def('phone-pebble', 'Phone Pebble', { w: 350, h: 640, r: 150, band: 6, bezel: 34, side: 30, top: 20, chin: 20, cutout: 'none', buttons: 'android', sr: 60, mm: 56 }, { tags: ['round', 'small', 'playful'], colors: ['sage', 'sky', 'rose', 'yellow', 'lilac', 'white', 'black'] }),
  def('phone-minimal', 'Phone Minimal', { w: 330, h: 600, r: 30, band: 5, bezel: 20, top: 6, chin: 74, cutout: 'none', buttons: 'android', sr: 4, face: true, extra: touchKeys, mm: 55 }, { tags: ['e-ink', 'small', 'simple'], colors: ['white', 'graphite', 'sand', 'sage', 'black'] }),
  def('phone-square', 'Phone Square', { w: 500, h: 700, r: 40, band: 5, bezel: 12, top: 26, chin: 190, cutout: 'none', buttons: 'android', sr: 6, face: true, extra: qwerty, mm: 90 }, { tags: ['keyboard', 'wide', 'business'] }),
  def('phone-radio', 'Phone Radio', {}, { tags: ['antenna', 'rugged', 'keypad', 'push to talk'], rotatable: false, make: radio, colors: ['graphite', 'black', 'yellow', 'orange', 'forest'] }),
];
