// Browser windows. Every one stretches to the ratio you ask for, so it fits any screenshot.
import { R, C, P, T, n } from '../shapes.js';
import { ratioOf } from '../ratio.js';
import { fit, dots, back, forward, reload, lock, plus, cross, dash, square, stack, menu, kebab, sidebar, share } from './chrome.js';

const COLORS = ['white', 'graphite', 'sky', 'sage', 'rose', 'lilac', 'yellow', 'sand'];
const W = 1280;
const URL = 'localhost:3000';

const finish = (parts, w, h, r, screen, extra = {}) => ({
  w, h, radius: r, screen,
  parts: [R('window', 0, 0, w, h, r), ...parts, R('hair', 0, 0, w, h, r, { over: true })],
  tintable: true, glare: false, mm: 330, ...extra,
});

function mac(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 56, r = 14, cy = bar / 2;
  const fw = W * 0.5, fx = (W - fw) / 2;
  const url = fit(o.url ?? URL, fw - 90, 15);
  return finish([
    R('chrome', 0, 0, W, bar, [r, r, 0, 0]),
    ...dots(26, cy),
    back(112, cy), forward(142, cy),
    R('field', fx, cy - 16, fw, 32, 9),
    lock(W / 2 - url.length * 4.3 - 14, cy - 2, 0.9),
    T('text', W / 2 + 4, cy + 5, url, { size: 15, anchor: 'middle' }),
    reload(fx + fw - 20, cy, 6.5),
    share(W - 98, cy + 1), plus(W - 60, cy), stack(W - 26, cy),
    P('hair', `M0 ${bar}H${W}`, { open: true }),
  ], W, bar + ch, r, { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] });
}

function tabbed(o = {}, win = false) {
  const ch = W / ratioOf(o.ratio, 16 / 10), strip = 46, tool = 50, bar = strip + tool, r = win ? 9 : 14;
  const tabs = (Array.isArray(o.tabs) && o.tabs.length ? o.tabs : [o.title || 'Lunetta', 'New tab']).slice(0, 4);
  const parts = [R('chrome', 0, 0, W, bar, [r, r, 0, 0])];
  let x = win ? 12 : 96;
  if (!win) parts.push(...dots(26, strip / 2 + 1));
  const tw = 236;
  tabs.forEach((t, i) => {
    if (i === 0) {
      parts.push(P('chromeAlt', `M${x - 10} ${strip}q10 0 10 -10V18q0 -10 10 -10H${x + tw - 10}q10 0 10 10V${strip - 10}q0 10 10 10Z`));
      parts.push(C('accent', x + 24, strip / 2 + 4, 7));
      parts.push(T('textStrong', x + 42, strip / 2 + 9, fit(t, tw - 84, 14), { size: 14 }));
      parts.push(cross(x + tw - 22, strip / 2 + 4, 4));
    } else {
      parts.push(C('field', x + 24, strip / 2 + 4, 7));
      parts.push(T('text', x + 42, strip / 2 + 9, fit(t, tw - 84, 14), { size: 14 }));
      parts.push(P('hair', `M${x + tw} 16V${strip - 8}`, { open: true }));
    }
    x += tw;
  });
  parts.push(plus(x + 22, strip / 2 + 4, 6));
  if (win) parts.push(dash(W - 132, strip / 2 + 2), square(W - 86, strip / 2 + 2, 5), cross(W - 40, strip / 2 + 2, 5.5));
  const cy = strip + tool / 2;
  parts.push(R('chromeAlt', 0, strip, W, tool, 0));
  parts.push(back(28, cy), forward(64, cy), reload(102, cy));
  const fx = 134, fw = W - fx - 64;
  parts.push(R('field', fx, cy - 17, fw, 34, 17));
  parts.push(lock(fx + 22, cy - 2, 0.9));
  parts.push(T('text', fx + 40, cy + 5, fit(o.url ?? URL, fw - 80, 15), { size: 15 }));
  parts.push(...kebab(W - 30, cy));
  parts.push(P('hair', `M0 ${bar}H${W}`, { open: true }));
  return finish(parts, W, bar + ch, r, { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] });
}

function minimal(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 44, r = 14;
  const parts = [R('chrome', 0, 0, W, bar, [r, r, 0, 0]), ...dots(24, bar / 2)];
  if (o.title || o.url) parts.push(T('text', W / 2, bar / 2 + 5, fit(o.title || o.url, W * 0.5, 14), { size: 14, anchor: 'middle' }));
  parts.push(P('hair', `M0 ${bar}H${W}`, { open: true }));
  return finish(parts, W, bar + ch, r, { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] });
}

function compact(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 52, r = 14, cy = bar / 2;
  const fw = W * 0.42, fx = (W - fw) / 2;
  return finish([
    R('chrome', 0, 0, W, bar, [r, r, 0, 0]),
    ...dots(26, cy), sidebar(112, cy), back(150, cy), forward(178, cy),
    R('field', fx, cy - 15, fw, 30, 15),
    T('text', W / 2, cy + 5, fit(o.url ?? URL, fw - 60, 14), { size: 14, anchor: 'middle' }),
    plus(W - 64, cy), stack(W - 28, cy),
    P('hair', `M0 ${bar}H${W}`, { open: true }),
  ], W, bar + ch, r, { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] });
}

function inset(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 46, m = 9, r = 18, cy = bar / 2 + 1;
  const w = W + m * 2, fw = w * 0.34;
  const spec = {
    w, h: bar + ch + m, radius: r, tintable: true, tint: 'lilac', glare: false, mm: 330,
    screen: { x: m, y: bar, w: W, h: ch, r: 11 },
    parts: [
      R('chrome', 0, 0, w, bar + ch + m, r),
      ...dots(26, cy), sidebar(112, cy), back(150, cy), forward(178, cy),
      R('field', (w - fw) / 2, cy - 14, fw, 28, 14),
      T('text', w / 2, cy + 5, fit(o.url ?? URL, fw - 40, 14), { size: 14, anchor: 'middle' }),
      plus(w - 30, cy),
      R('window', m, bar, W, ch, 11),
      R('hair', 0, 0, w, bar + ch + m, r, { over: true }),
    ],
  };
  return spec;
}

function side(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), sb = 236, m = 9, r = 18;
  const w = sb + W + m, h = ch + m * 2;
  const tabs = (Array.isArray(o.tabs) && o.tabs.length ? o.tabs : [o.title || 'Lunetta', 'Inbox', 'Design notes', 'Calendar']).slice(0, 8);
  const parts = [R('chrome', 0, 0, w, h, r), ...dots(28, 30), sidebar(sb - 92, 30), back(sb - 56, 30), forward(sb - 28, 30)];
  parts.push(R('field', 14, 56, sb - 22, 34, 10));
  parts.push(lock(32, 71, 0.85));
  parts.push(T('text', 48, 78, fit(o.url ?? URL, sb - 70, 14), { size: 14 }));
  tabs.forEach((t, i) => {
    const y = 108 + i * 42;
    if (y + 36 > h - 50) return;
    if (i === 0) parts.push(R('chromeAlt', 14, y, sb - 22, 36, 10));
    parts.push(C(i === 0 ? 'accent' : 'field', 34, y + 18, 8));
    parts.push(T(i === 0 ? 'textStrong' : 'text', 52, y + 23, fit(t, sb - 76, 14), { size: 14 }));
  });
  if (h > 260) parts.push(plus(34, h - 30, 6), T('text', 52, h - 25, 'New tab', { size: 14 }));
  parts.push(R('window', sb, m, W, ch, 11));
  parts.push(R('hair', 0, 0, w, h, r, { over: true }));
  return { w, h, radius: r, tintable: true, tint: 'sage', glare: false, mm: 380, screen: { x: sb, y: m, w: W, h: ch, r: 11 }, parts };
}

function address(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 64, r = 14, cy = bar / 2;
  const fx = 136, fw = W - fx - 24;
  return finish([
    R('chrome', 0, 0, W, bar, [r, r, 0, 0]),
    back(30, cy, 8), forward(68, cy, 8), reload(106, cy, 8),
    R('field', fx, cy - 20, fw, 40, 20),
    lock(fx + 26, cy - 2, 1),
    T('text', fx + 46, cy + 6, fit(o.url ?? URL, fw - 90, 17), { size: 17 }),
    P('hair', `M0 ${bar}H${W}`, { open: true }),
  ], W, bar + ch, r, { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] });
}

function mobile(o = {}, bottom = false) {
  const w = 390, ch = w / ratioOf(o.ratio, 390 / 620), r = 22;
  const top = bottom ? 0 : 54, foot = bottom ? 104 : 50;
  const h = top + ch + foot;
  const parts = [];
  const url = fit(o.url ?? URL, 250, 14);
  if (!bottom) {
    parts.push(R('chrome', 0, 0, w, top, [r, r, 0, 0]));
    parts.push(R('field', 12, 10, w - 68, 34, 17));
    parts.push(lock(w / 2 - 28 - url.length * 4 - 12, 25, 0.85));
    parts.push(T('text', w / 2 - 28 + 4, 32, url, { size: 14, anchor: 'middle' }));
    parts.push(stack(w - 28, 27, 7));
    parts.push(P('hair', `M0 ${top}H${w}`, { open: true }));
  }
  const fy = top + ch;
  parts.push(R('chrome', 0, fy, w, foot, [0, 0, r, r]));
  parts.push(P('hair', `M0 ${fy}H${w}`, { open: true }));
  let iy = fy + foot / 2;
  if (bottom) {
    parts.push(R('field', 14, fy + 10, w - 28, 40, 14));
    parts.push(T('text', w / 2, fy + 35, url, { size: 14, anchor: 'middle' }));
    parts.push(reload(w - 36, fy + 30, 6));
    iy = fy + 78;
  }
  const xs = [0.1, 0.3, 0.5, 0.7, 0.9].map((k) => w * k);
  parts.push(back(xs[0], iy, 7), forward(xs[1], iy, 7), bottom ? share(xs[2], iy + 1) : plus(xs[2], iy, 7), stack(xs[3], iy, 7), menu(xs[4], iy, 7));
  return finish(parts, w, h, r, { x: 0, y: top, w, h: ch, r: bottom ? [r, r, 0, 0] : 0 }, { mm: 70 });
}

const def = (id, name, make, tags, note = '') => ({ id, name, family: 'browser', flexible: true, colors: COLORS, tags, note, make });

export const browsers = [
  def('browser', 'Browser', mac, ['safari style', 'address bar', 'window'], 'Set url to change the address. The window stretches to any ratio.'),
  def('browser-tabs', 'Browser Tabs', (o) => tabbed(o), ['chrome style', 'tabs'], 'Pass tabs as a list of titles. The first one is the active tab.'),
  def('browser-win', 'Browser Windows', (o) => tabbed(o, true), ['windows', 'edge style', 'tabs']),
  def('browser-minimal', 'Browser Minimal', minimal, ['dots', 'clean', 'simple']),
  def('browser-compact', 'Browser Compact', compact, ['one row', 'pill']),
  def('browser-inset', 'Browser Inset', inset, ['arc style', 'tinted', 'rounded page']),
  def('browser-side', 'Browser Sidebar', side, ['arc style', 'vertical tabs', 'tinted']),
  def('browser-address', 'Browser Address', address, ['no dots', 'big address bar']),
  def('browser-mobile', 'Browser Mobile', (o) => mobile(o), ['phone', 'portrait']),
  def('browser-mobile-bottom', 'Browser Mobile Bottom', (o) => mobile(o, true), ['phone', 'bottom bar']),
];
void n;
