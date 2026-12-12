// Several framed screens in one picture: a laptop with a phone in front, three phones in a fan, and so on.
import { svg } from './render.js';

const size = (s) => {
  const m = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(s);
  return [+m[1], +m[2]];
};
const inner = (s) => s.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
const r2 = (v) => +(+v).toFixed(2);

// Ready-made layouts. Each takes the pictures in order and returns the items to place.
export const layouts = {
  duo: (src = []) => [
    { frame: 'laptop', src: src[0], x: 0, y: 0, width: 1000 },
    { frame: 'phone', src: src[1] ?? src[0], x: 770, y: 250, width: 200 },
  ],
  trio: (src = []) => [
    { frame: 'phone', src: src[0], x: 0, y: 70, width: 250, rotate: -8 },
    { frame: 'phone', src: src[2] ?? src[0], x: 430, y: 70, width: 250, rotate: 8 },
    { frame: 'phone', src: src[1] ?? src[0], x: 205, y: 0, width: 270 },
  ],
  responsive: (src = []) => [
    { frame: 'monitor', src: src[0], x: 150, y: 0, width: 760 },
    { frame: 'laptop', src: src[1] ?? src[0], x: 520, y: 330, width: 560 },
    { frame: 'tablet', src: src[2] ?? src[0], x: 30, y: 290, width: 230 },
    { frame: 'phone', src: src[3] ?? src[0], x: 250, y: 400, width: 110 },
  ],
  desk: (src = []) => [
    { frame: 'monitor-studio', src: src[0], x: 0, y: 0, width: 760 },
    { frame: 'laptop', src: src[1] ?? src[0], x: 600, y: 250, width: 640 },
  ],
  stack: (src = []) => [
    { frame: 'card', src: src[2] ?? src[0], x: 120, y: 0, width: 700, opacity: 0.55 },
    { frame: 'card', src: src[1] ?? src[0], x: 60, y: 50, width: 820, opacity: 0.8 },
    { frame: 'card', src: src[0], x: 0, y: 110, width: 940 },
  ],
};

export const layoutNames = Object.keys(layouts);

// items: [{ frame, src, x, y, width, rotate, opacity, ...frame options }] or the name of a layout.
export function scene(items, opts = {}) {
  const list = typeof items === 'string' ? (layouts[items] || layouts.duo)(opts.src || []) : items;
  const shared = { finish: opts.finish, color: opts.color, shadow: opts.shadow ?? 'soft', glare: opts.glare, theme: opts.theme };
  const placed = list.map((it, i) => {
    const { frame = 'phone', x = 0, y = 0, width = 300, rotate = 0, opacity, ...rest } = it;
    const s = svg(frame, { ...shared, ...rest, rotate, uid: `${opts.uid || 'ls'}${i}` });
    const [vw, vh] = size(s);
    const k = width / vw;
    return { s, x, y, w: width, h: vh * k, k, opacity };
  });
  const minX = Math.min(...placed.map((p) => p.x)), minY = Math.min(...placed.map((p) => p.y));
  const maxX = Math.max(...placed.map((p) => p.x + p.w)), maxY = Math.max(...placed.map((p) => p.y + p.h));
  const big = Math.max(maxX - minX, maxY - minY);
  const pad = big * (opts.padding ?? (opts.background ? 0.08 : 0.02));
  const W = maxX - minX + pad * 2, H = maxY - minY + pad * 2;
  let bg = '';
  if (opts.background && opts.background !== 'none' && opts.background !== 'transparent') {
    const one = svg('card', { background: opts.background, padding: 0, uid: `${opts.uid || 'ls'}b` });
    const m = /<defs><linearGradient[^]*?<\/defs>/.exec(one);
    const fill = /<rect width="[\d.]+" height="[\d.]+" rx="[\d.]+" fill="([^"]+)"/.exec(one);
    bg = `${m ? m[0] : ''}<rect width="${r2(W)}" height="${r2(H)}" rx="${r2((opts.backgroundRadius || 0) * big)}" fill="${fill ? fill[1] : '#fff'}"/>`;
  }
  const body = placed.map((p) => `<g transform="translate(${r2(p.x - minX + pad)} ${r2(p.y - minY + pad)}) scale(${+p.k.toFixed(5)})"${p.opacity != null ? ` opacity="${p.opacity}"` : ''}>${inner(p.s)}</g>`).join('');
  const dim = opts.width ? ` width="${r2(opts.width)}" height="${r2((opts.width * H) / W)}"` : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${r2(W)} ${r2(H)}"${dim}${opts.alt ? ` role="img" aria-label="${String(opts.alt).replace(/[<>&"]/g, '')}"` : ''}>${bg}${body}</svg>`;
}
