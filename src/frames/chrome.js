// Small drawing helpers shared by the browser and window frames.
import { R, C, P, T, n } from '../shapes.js';

// Text has no measured width in a plain SVG, so long strings are cut to fit by estimate.
export const fit = (text, width, size) => {
  const s = String(text ?? '');
  const max = Math.max(3, Math.floor(width / (size * 0.56)));
  return s.length > max ? `${s.slice(0, max - 1)}…` : s;
};

export const dots = (x, y, r = 7, gap = 22) => [C('dotR', x, y, r), C('dotY', x + gap, y, r), C('dotG', x + gap * 2, y, r)];

const icon = (d, o = {}) => P('icon', d, { open: true, ...o });
export const back = (x, y, s = 7) => icon(`M${n(x + s * 0.5)} ${n(y - s)}L${n(x - s * 0.5)} ${n(y)}L${n(x + s * 0.5)} ${n(y + s)}`);
export const forward = (x, y, s = 7) => icon(`M${n(x - s * 0.5)} ${n(y - s)}L${n(x + s * 0.5)} ${n(y)}L${n(x - s * 0.5)} ${n(y + s)}`, { o: 0.5 });
export const reload = (x, y, r = 7.5) => icon(`M${n(x + r)} ${n(y)}A${r} ${r} 0 1 1 ${n(x)} ${n(y - r)}M${n(x - 3)} ${n(y - r - 4)}L${n(x + 1.5)} ${n(y - r)}L${n(x - 3)} ${n(y - r + 4)}`);
export const lock = (x, y, s = 1) => icon(`M${n(x - 3.5 * s)} ${n(y - 1 * s)}v${n(-2.5 * s)}a${n(3.5 * s)} ${n(3.5 * s)} 0 0 1 ${n(7 * s)} 0v${n(2.5 * s)}M${n(x - 5.5 * s)} ${n(y - 1 * s)}h${n(11 * s)}v${n(8 * s)}h${n(-11 * s)}Z`, { sw: 0.8 });
export const plus = (x, y, s = 6.5) => icon(`M${n(x - s)} ${n(y)}H${n(x + s)}M${n(x)} ${n(y - s)}V${n(y + s)}`);
export const cross = (x, y, s = 5) => icon(`M${n(x - s)} ${n(y - s)}L${n(x + s)} ${n(y + s)}M${n(x + s)} ${n(y - s)}L${n(x - s)} ${n(y + s)}`);
export const dash = (x, y, s = 6) => icon(`M${n(x - s)} ${n(y)}H${n(x + s)}`);
export const square = (x, y, s = 5.5) => icon(`M${n(x - s)} ${n(y - s)}h${n(s * 2)}v${n(s * 2)}h${n(-s * 2)}Z`);
export const stack = (x, y, s = 6) => icon(`M${n(x - s)} ${n(y - s + 3)}h${n(s * 2 - 3)}v${n(s * 2 - 3)}h${n(-s * 2 + 3)}ZM${n(x - s + 3)} ${n(y - s + 3)}v-3h${n(s * 2 - 3)}v${n(s * 2 - 3)}h-3`);
export const menu = (x, y, s = 7) => icon(`M${n(x - s)} ${n(y - 5)}H${n(x + s)}M${n(x - s)} ${n(y)}H${n(x + s)}M${n(x - s)} ${n(y + 5)}H${n(x + s)}`);
export const kebab = (x, y) => [C('icon', x, y - 6, 1), C('icon', x, y, 1), C('icon', x, y + 6, 1)];
export const sidebar = (x, y, s = 8) => icon(`M${n(x - s)} ${n(y - s * 0.75)}h${n(s * 2)}v${n(s * 1.5)}h${n(-s * 2)}ZM${n(x - s * 0.3)} ${n(y - s * 0.75)}v${n(s * 1.5)}`);
export const share = (x, y, s = 7) => icon(`M${n(x)} ${n(y + 2)}V${n(y - s)}M${n(x - 4)} ${n(y - s + 4)}L${n(x)} ${n(y - s)}L${n(x + 4)} ${n(y - s + 4)}M${n(x - s)} ${n(y - 1)}v${n(s)}h${n(s * 2)}v${n(-s)}`);


// Rounds every number that is dropped into a path string.
const f = (strings, ...vals) => strings.reduce((acc, str, i) => acc + str + (i < vals.length ? n(vals[i]) : ''), '');

// More glyphs for players, posts and calls. `e` carries extras such as { over: true }.
export const play = (x, y, s = 9, e = {}) => P('inkFill', f`M${x - s * 0.7} ${y - s}L${x + s} ${y}L${x - s * 0.7} ${y + s}Z`, e);
export const pause = (x, y, s = 8, e = {}) => P('inkFill', f`M${x - s * 0.8} ${y - s}h${s * 0.6}v${s * 2}h${-s * 0.6}ZM${x + s * 0.2} ${y - s}h${s * 0.6}v${s * 2}h${-s * 0.6}Z`, e);
export const skip = (x, y, s = 8, dir = 1, e = {}) => P('inkFill', f`M${x - dir * s} ${y - s}L${x + dir * s * 0.5} ${y}L${x - dir * s} ${y + s}ZM${x + dir * s * 0.55} ${y - s}h${dir * s * 0.45}v${s * 2}h${-dir * s * 0.45}Z`, e);
export const heart = (x, y, s = 9, e = {}) => icon(f`M${x} ${y + s * 0.9}C${x - s * 1.7} ${y - s * 0.1} ${x - s * 0.9} ${y - s * 1.3} ${x} ${y - s * 0.35}C${x + s * 0.9} ${y - s * 1.3} ${x + s * 1.7} ${y - s * 0.1} ${x} ${y + s * 0.9}Z`, e);
export const bubble = (x, y, s = 9, e = {}) => icon(f`M${x - s} ${y - s * 0.85}h${s * 2}v${s * 1.4}h${-s * 1.1}l${-s * 0.55} ${s * 0.6}v${-s * 0.6}h${-s * 0.35}Z`, e);
export const send = (x, y, s = 9, e = {}) => icon(f`M${x - s} ${y - s * 0.15}L${x + s} ${y - s}L${x + s * 0.15} ${y + s}L${x - s * 0.1} ${y + s * 0.1}ZM${x - s * 0.1} ${y + s * 0.1}L${x + s} ${y - s}`, e);
export const bookmark = (x, y, s = 9, e = {}) => icon(f`M${x - s * 0.65} ${y - s}h${s * 1.3}v${s * 2}l${-s * 0.65} ${-s * 0.6}l${-s * 0.65} ${s * 0.6}Z`, e);
export const repost = (x, y, s = 9, e = {}) => icon(f`M${x - s} ${y + s * 0.15}v${-s * 0.6}h${s * 1.55}M${x + s * 0.15} ${y - s * 1.05}l${s * 0.5} ${s * 0.6}l${-s * 0.5} ${s * 0.6}M${x + s} ${y - s * 0.15}v${s * 0.6}h${-s * 1.55}M${x - s * 0.15} ${y + s * 1.05}l${-s * 0.5} ${-s * 0.6}l${s * 0.5} ${-s * 0.6}`, e);
export const volume = (x, y, s = 8, e = {}) => icon(f`M${x - s} ${y - s * 0.4}h${s * 0.6}l${s * 0.7} ${-s * 0.6}v${s * 2}l${-s * 0.7} ${-s * 0.6}h${-s * 0.6}ZM${x + s * 0.8} ${y - s * 0.55}q${s * 0.55} ${s * 0.55} 0 ${s * 1.1}`, e);
export const expand = (x, y, s = 8, e = {}) => icon(f`M${x - s} ${y - s * 0.3}V${y - s}h${s * 0.7}M${x + s * 0.3} ${y - s}H${x + s}v${s * 0.7}M${x + s} ${y + s * 0.3}V${y + s}h${-s * 0.7}M${x - s * 0.3} ${y + s}H${x - s}v${-s * 0.7}`, e);
export const mic = (x, y, s = 9, e = {}) => icon(f`M${x - s * 0.32} ${y - s * 0.7}a${s * 0.32} ${s * 0.32} 0 0 1 ${s * 0.64} 0v${s * 0.6}a${s * 0.32} ${s * 0.32} 0 0 1 ${-s * 0.64} 0ZM${x - s * 0.7} ${y - s * 0.05}a${s * 0.7} ${s * 0.7} 0 0 0 ${s * 1.4} 0M${x} ${y + s * 0.65}v${s * 0.4}`, e);
export const camera = (x, y, s = 9, e = {}) => icon(f`M${x - s} ${y - s * 0.6}h${s * 1.3}v${s * 1.2}h${-s * 1.3}ZM${x + s * 0.3} ${y - s * 0.1}l${s * 0.7} ${-s * 0.4}v${s}l${-s * 0.7} ${-s * 0.4}`, e);
export const search = (x, y, s = 7, e = {}) => icon(f`M${x + s * 0.3} ${y + s * 0.3}L${x + s} ${y + s}M${x - s * 0.9} ${y - s * 0.2}a${s * 0.7} ${s * 0.7} 0 1 0 ${s * 1.4} 0a${s * 0.7} ${s * 0.7} 0 1 0 ${-s * 1.4} 0`, e);
export const gear = (x, y, s = 8, e = {}) => icon(f`M${x - s * 0.4} ${y}a${s * 0.4} ${s * 0.4} 0 1 0 ${s * 0.8} 0a${s * 0.4} ${s * 0.4} 0 1 0 ${-s * 0.8} 0M${x} ${y - s}v${s * 0.35}M${x} ${y + s * 0.65}v${s * 0.35}M${x - s} ${y}h${s * 0.35}M${x + s * 0.65} ${y}h${s * 0.35}M${x - s * 0.7} ${y - s * 0.7}l${s * 0.25} ${s * 0.25}M${x + s * 0.45} ${y + s * 0.45}l${s * 0.25} ${s * 0.25}M${x - s * 0.7} ${y + s * 0.7}l${s * 0.25} ${-s * 0.25}M${x + s * 0.45} ${y - s * 0.45}l${s * 0.25} ${-s * 0.25}`, e);
export const folder = (x, y, s = 8, e = {}) => icon(f`M${x - s} ${y - s * 0.7}h${s * 0.75}l${s * 0.3} ${s * 0.35}h${s * 0.95}v${s * 1.1}h${-s * 2}Z`, e);
export const page = (x, y, s = 8, e = {}) => icon(f`M${x - s * 0.65} ${y - s}h${s * 0.8}l${s * 0.5} ${s * 0.5}v${s * 1.5}h${-s * 1.3}ZM${x - s * 0.3} ${y}h${s * 0.6}M${x - s * 0.3} ${y + s * 0.4}h${s * 0.6}`, e);
export const star = (x, y, s = 10, e = {}) => {
  let d = '';
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? s * 0.45 : s;
    d += `${i ? 'L' : 'M'}${n(x + Math.cos(a) * r)} ${n(y + Math.sin(a) * r)}`;
  }
  return P('accent', `${d}Z`, e);
};
// A grey stroke that stands in for a line of text.
export const bar = (x, y, w, e = {}) => P('icon', f`M${x} ${y}h${w}`, { open: true, sw: 3.4, o: 0.28, ...e });
// A rounded box with a pointer. The pointer sits on the bottom edge, or on the top when up is true.
export const callout = (w, h, r, tx, tw = 26, th = 26, up = false) => {
  const y0 = up ? th : 0, y1 = y0 + h;
  const a = (ex, ey) => `A${n(r)} ${n(r)} 0 0 1 ${n(ex)} ${n(ey)}`;
  return [
    `M${n(r)} ${n(y0)}`,
    up ? `H${n(tx - tw)}L${n(tx)} 0L${n(tx + tw)} ${n(y0)}` : '',
    `H${n(w - r)}`, a(w, y0 + r), `V${n(y1 - r)}`, a(w - r, y1),
    up ? '' : `H${n(tx + tw)}L${n(tx)} ${n(y1 + th)}L${n(tx - tw)} ${n(y1)}`,
    `H${n(r)}`, a(0, y1 - r), `V${n(y0 + r)}`, a(r, y0), 'Z',
  ].join('');
};

export const text = (role, x, y, str, o) => T(role, x, y, str, o);
export { R, C, P, T, n };
