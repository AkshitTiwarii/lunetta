// App windows, terminals, editors and plain cards.
import { R, C, P, T } from '../shapes.js';
import { ratioOf } from '../ratio.js';
import { fit, dots, cross, dash, square, plus } from './chrome.js';

const COLORS = ['white', 'graphite', 'sky', 'sage', 'rose', 'lilac', 'yellow', 'sand'];
const W = 1280;

function appWindow(o = {}, kind = 'mac') {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 46, r = kind === 'win' ? 9 : 14, cy = bar / 2;
  const parts = [R('window', 0, 0, W, bar + ch, r), R('chrome', 0, 0, W, bar, [r, r, 0, 0])];
  const title = o.title ?? (kind === 'terminal' ? 'zsh' : 'Untitled');
  if (kind === 'win') {
    parts.push(R('accent', 18, cy - 8, 16, 16, 4));
    parts.push(T('text', 46, cy + 5, fit(title, W * 0.5, 14), { size: 14 }));
    parts.push(dash(W - 132, cy), square(W - 86, cy, 5), cross(W - 40, cy, 5.5));
  } else {
    parts.push(...dots(26, cy));
    parts.push(T('text', W / 2, cy + 5, fit(title, W * 0.5, 14), { size: 14, anchor: 'middle', mono: kind === 'terminal' }));
  }
  parts.push(P('hair', `M0 ${bar}H${W}`, { open: true }));
  parts.push(R('hair', 0, 0, W, bar + ch, r, { over: true }));
  return { w: W, h: bar + ch, radius: r, tintable: true, glare: false, mm: 330, theme: kind === 'terminal' ? 'dark' : undefined, screen: { x: 0, y: bar, w: W, h: ch, r: [0, 0, r, r] }, parts };
}

function editor(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), bar = 44, tabsH = 40, rail = 54, foot = 26, r = 14;
  const w = W + rail, h = bar + tabsH + ch + foot;
  const tabs = (Array.isArray(o.tabs) && o.tabs.length ? o.tabs : ['index.js', 'frame.css', 'README.md']).slice(0, 5);
  const parts = [R('window', 0, 0, w, h, r), R('chrome', 0, 0, w, bar, [r, r, 0, 0]), ...dots(26, bar / 2)];
  parts.push(T('text', w / 2, bar / 2 + 5, fit(o.title ?? 'lunetta', w * 0.4, 14), { size: 14, anchor: 'middle' }));
  parts.push(R('chrome', 0, bar, rail, h - bar - foot, 0));
  for (let i = 0; i < 4; i++) parts.push(R('icon', rail / 2 - 10, bar + 22 + i * 46, 20, 20, 5, { o: i === 0 ? 1 : 0.5 }));
  parts.push(R('chrome', rail, bar, W, tabsH, 0));
  let x = rail;
  tabs.forEach((t, i) => {
    const label = fit(t, 150, 13), tw = Math.max(110, label.length * 8 + 56);
    if (x + tw > w - 20) return;
    if (i === 0) parts.push(R('window', x, bar, tw, tabsH + 1, 0), R('accent', x, bar, tw, 2.5, 0));
    parts.push(T(i === 0 ? 'textStrong' : 'text', x + 18, bar + tabsH / 2 + 5, label, { size: 13, mono: true }));
    parts.push(cross(x + tw - 18, bar + tabsH / 2, 3.5));
    x += tw;
  });
  parts.push(P('hair', `M0 ${bar}H${w}M${rail} ${bar}V${h - foot}M${rail} ${bar + tabsH}H${w}`, { open: true }));
  parts.push(R('accent', 0, h - foot, w, foot, [0, 0, r, r]));
  parts.push(R('hair', 0, 0, w, h, r, { over: true }));
  return { w, h, radius: r, tintable: true, glare: false, mm: 340, theme: 'dark', screen: { x: rail, y: bar + tabsH, w: W, h: ch, r: 0 }, parts };
}

function glass(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 10), m = 14, r = 30;
  const w = W + m * 2, h = ch + m * 2;
  return {
    w, h, radius: r, tintable: true, glare: false, mm: 330,
    screen: { x: m, y: m, w: W, h: ch, r: r - m },
    parts: [R('chromeAlt', 0, 0, w, h, r, { o: 0.55 }), R('hair', 0, 0, w, h, r), R('window', m, m, W, ch, r - m), R('hair', m, m, W, ch, r - m, { over: true })],
  };
}

function retro(o = {}) {
  const ch = W / ratioOf(o.ratio, 4 / 3), bar = 46, off = 12;
  const title = fit(o.title ?? 'Untitled', W * 0.4, 18);
  const tw = title.length * 11 + 36;
  const parts = [R('hard', off, off, W, bar + ch, 0), R('window', 0, 0, W, bar + ch, 0)];
  const a = (W - tw) / 2, b = (W + tw) / 2;
  let stripes = '';
  for (let i = 0; i < 6; i++) {
    const y = 10 + i * 5.2;
    stripes += `M58 ${y}H${a}M${b} ${y}H${W - 20}M14 ${y}H22`;
  }
  parts.push(P('ink', stripes, { open: true, sw: 0.8 }));
  parts.push(R('ink', 26, 11, 26, 24, 0));
  parts.push(T('textStrong', W / 2, bar / 2 + 7, title, { size: 18, anchor: 'middle', weight: 700 }));
  parts.push(P('ink', `M0 ${bar}H${W}`, { open: true, over: true, sw: 1.3 }));
  parts.push(R('ink', 0, 0, W, bar + ch, 0, { over: true, sw: 1.6 }));
  return { w: W + off, h: bar + ch + off, radius: 0, glare: false, mm: 330, outline: R('x', 0, 0, W, bar + ch, 0).d, screen: { x: 0, y: bar, w: W, h: ch, r: 0 }, parts };
}

function card(o = {}, stackN = 0) {
  const w = 1200, ch = w / ratioOf(o.ratio, 16 / 10);
  const r = o.radius != null ? Math.max(0, +o.radius) * (w / 600) : 30;
  const step = 26, top = stackN * step;
  const parts = [];
  for (let i = stackN; i >= 1; i--) {
    const inset = i * w * 0.035;
    parts.push(R('window', inset, top - i * step, w - inset * 2, ch, r, { o: 1 - i * 0.28 }));
  }
  parts.push(R('window', 0, top, w, ch, r), R('hair', 0, top, w, ch, r, { over: true }));
  return { w, h: top + ch, radius: r, tintable: true, glare: false, mm: 320, outline: R('x', 0, top, w, ch, r).d, screen: { x: 0, y: top, w, h: ch, r }, parts };
}

const def = (id, name, make, tags, note = '', colors = COLORS) => ({ id, name, family: 'window', flexible: true, colors, tags, note, make });

export const windows = [
  def('window', 'Window', (o) => appWindow(o), ['mac style', 'app', 'title bar'], 'Set title to name the window.'),
  def('window-win', 'Window Windows', (o) => appWindow(o, 'win'), ['windows', 'app', 'title bar']),
  def('terminal', 'Terminal', (o) => appWindow(o, 'terminal'), ['console', 'cli', 'dark'], 'Dark by default. Set theme to light for a light terminal.'),
  def('editor', 'Code Editor', editor, ['ide', 'tabs', 'dark'], 'Pass tabs as a list of file names.'),
  def('window-glass', 'Window Glass', glass, ['soft border', 'no title bar']),
  def('window-retro', 'Window Retro', retro, ['classic', 'pixel era', 'hard shadow'], '', ['white']),
  def('card', 'Card', (o) => card(o), ['rounded', 'plain', 'screenshot'], 'Rounded corners and a hairline. Set radius to change the corner.'),
  def('card-stack', 'Card Stack', (o) => card(o, 2), ['layers', 'pile', 'slides']),
];
void C; void plus;
