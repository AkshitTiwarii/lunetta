// Turns a frame spec into SVG layers, a standalone SVG, or an HTML string.
import { frames } from './frames/index.js';
import { makeFinish, finishes } from './finish.js';
import { rr, n } from './shapes.js';
import { resolve } from './color.js';
export { ratioOf } from './ratio.js';

// The same options always give the same ids, so server and client markup match.
const hash = (str) => {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h + str.charCodeAt(i)) >>> 0;
  return h.toString(36);
};
const uidOf = (id, opts) => {
  if (opts.uid) return String(opts.uid);
  const { src, content, alt, ...rest } = opts;
  void src; void content; void alt;
  return `lu${hash(`${id}|${JSON.stringify(rest)}`)}`;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const attrs = (o) => Object.entries(o).filter(([, v]) => v != null && v !== false).map(([k, v]) => ` ${k}="${esc(v)}"`).join('');

export const poses = {
  flat: null,
  tilt: { z: -7 },
  'tilt-right': { z: 7 },
  left: { y: 28, x: 6 },
  right: { y: -28, x: 6 },
  lay: { x: 52 },
  'iso-left': { x: 55, z: 45 },
  'iso-right': { x: 55, z: -45 },
};

export const shadows = ['none', 'soft', 'float', 'ground'];

function resolveId(id) {
  const key = String(id || 'phone').toLowerCase();
  const def = frames[key];
  if (!def) throw new Error(`lunetta: there is no frame called "${id}". Use list() or run "lunetta list" to see every frame.`);
  return def;
}

// The spec for one frame with its options applied (ratio, landscape and so on).
export function build(id, opts = {}) {
  const def = resolveId(id);
  let spec = def.make(opts);
  spec = { radius: 0, ...spec, id: def.id, name: def.name, family: def.family };
  if (opts.landscape && def.rotatable) {
    const s = spec.screen;
    spec = {
      ...spec,
      rawScreen: s,
      w: spec.h, h: spec.w,
      rotate: spec.w,
      screen: { x: s.y, y: spec.w - s.x - s.w, w: s.h, h: s.w, r: Array.isArray(s.r) ? [s.r[1], s.r[2], s.r[3], s.r[0]] : s.r },
    };
  }
  return spec;
}

function paintParts(spec, opts, uid) {
  const defs = [];
  let g = 0;
  const grad = (dir, stops) => {
    const id = `${uid}g${g++}`;
    const body = stops.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a != null ? ` stop-opacity="${a}"` : ''}/>`).join('');
    if (dir === 'r') defs.push(`<radialGradient id="${id}" cx="0.35" cy="0.35" r="0.75">${body}</radialGradient>`);
    else {
      const v = dir === 'v' ? 'x1="0" y1="0" x2="0" y2="1"' : dir === 'h' ? 'x1="0" y1="0" x2="1" y2="0"' : 'x1="0" y1="0" x2="1" y2="1"';
      defs.push(`<linearGradient id="${id}" ${v}>${body}</linearGradient>`);
    }
    return `url(#${id})`;
  };
  const finish = finishes.includes(opts.finish) ? opts.finish : 'real';
  const u = Math.max(spec.w, spec.h) / 620;
  const style = makeFinish(finish, {
    u, grad,
    color: opts.color ?? (finish === 'real' ? spec.color : undefined),
    band: opts.band,
    accent: opts.accent,
    bezel: opts.bezel,
    fill: opts.fill,
    theme: opts.theme || spec.theme || 'light',
    chromeColor: spec.tintable ? (opts.color ?? spec.tint) : null,
  });
  const out = { under: [], over: [] };
  const parts = [...spec.parts];
  if (opts.glare && finish === 'real' && spec.glare !== false) {
    const s = spec.rawScreen || spec.screen;
    parts.push({ role: 'glare', over: true, d: rr(s.x, s.y, s.w, s.h, s.r), clipGlare: true });
  }
  for (const p of parts) {
    if (p.only && !p.only.includes(finish)) continue;
    if (p.not && p.not.includes(finish)) continue;
    const a = style(p);
    if (!a) continue;
    if (p.o != null) a.opacity = p.o;
    let el;
    if (p.text != null) {
      const font = p.hand ? "'Segoe Print', 'Bradley Hand', 'Marker Felt', 'Comic Sans MS', cursive" : p.mono ? 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace' : "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Helvetica, Arial, sans-serif";
      el = `<text x="${n(p.x)}" y="${n(p.y)}" font-family="${font}" font-size="${n(p.size || 13)}" font-weight="${p.weight || 500}" text-anchor="${p.anchor || 'start'}"${attrs(a)}>${esc(p.text)}</text>`;
    } else {
      if (p.open) a.fill = 'none';
      el = `<path d="${p.d}"${p.evenodd ? ' fill-rule="evenodd"' : ''}${attrs(a)}/>`;
    }
    (p.over ? out.over : out.under).push(el);
  }
  return { defs, under: out.under.join(''), over: out.over.join(''), u, finish };
}

function shadowMarkup(spec, kind, uid, opts = {}) {
  if (!kind || kind === 'none' || kind === false) return { markup: '', pad: 0 };
  if (opts.finish === 'line' && !opts.fill) return { markup: '', pad: 0 };
  const W = spec.rotate ? spec.h : spec.w, H = spec.rotate ? spec.w : spec.h;
  const big = Math.max(W, H);
  const sil = spec.outline || rr(0, 0, W, H, spec.radius);
  const k = kind === true ? 'soft' : kind;
  if (k === 'ground') {
    const blur = big * 0.018;
    const g = spec.ground || { cx: W / 2, cy: H, rx: W * 0.47, ry: Math.max(H * 0.022, big * 0.012) };
    return {
      markup: `<filter id="${uid}s" x="-30%" y="-400%" width="160%" height="900%"><feGaussianBlur stdDeviation="${n(blur)}"/></filter><ellipse cx="${n(g.cx)}" cy="${n(g.cy)}" rx="${n(g.rx)}" ry="${n(g.ry)}" fill="#000" fill-opacity="0.42" filter="url(#${uid}s)"/>`,
      pad: blur * 3,
    };
  }
  const blur = big * (k === 'float' ? 0.045 : 0.02);
  const dy = big * (k === 'float' ? 0.055 : 0.016);
  const op = k === 'float' ? 0.34 : 0.26;
  return {
    markup: `<filter id="${uid}s" x="-40%" y="-40%" width="180%" height="190%"><feGaussianBlur stdDeviation="${n(blur)}"/></filter><path d="${sil}" transform="translate(0 ${n(dy)})" fill="#000" fill-opacity="${op}" filter="url(#${uid}s)"/>`,
    pad: blur * 3 + dy,
  };
}

// Two SVG layers and the screen box. Everything the wrappers need.
export function layers(id, opts = {}) {
  const spec = build(id, opts);
  const uid = uidOf(id, opts);
  const { defs, under, over, finish } = paintParts(spec, opts, uid);
  const W = spec.w, H = spec.h;
  const turn = spec.rotate ? ` transform="translate(0 ${n(spec.rotate)}) rotate(-90)"` : '';
  const sh = shadowMarkup(spec, opts.shadow, uid, opts);
  const head = `xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(W)} ${n(H)}" style="display:block;width:100%;height:100%"`;
  const s = spec.screen;
  return {
    id: spec.id, name: spec.name, family: spec.family, finish, uid,
    width: W, height: H,
    screen: { x: s.x, y: s.y, w: s.w, h: s.h, r: s.r || 0 },
    pad: sh.pad,
    defs: defs.join(''),
    shadow: sh.markup,
    turn,
    underInner: under,
    overInner: over,
    under: `<svg ${head} overflow="visible" aria-hidden="true">${defs.length || sh.markup ? `<defs>${defs.join('')}</defs>` : ''}${sh.markup ? `<g${turn}>${sh.markup}</g>` : ''}<g${turn}>${under}</g></svg>`,
    over: over ? `<svg ${head} aria-hidden="true"><g${turn}>${over}</g></svg>` : '',
  };
}

function poseMatrix(pose) {
  const p = typeof pose === 'string' ? poses[pose] : pose;
  if (!p) return null;
  const rad = (d) => ((d || 0) * Math.PI) / 180;
  const [x, y, z] = [rad(p.x), rad(p.y), rad(p.z)];
  const mul = (A, B) => A.map((r, i) => r.map((_, j) => r.reduce((s, _v, k) => s + A[i][k] * B[k][j], 0)));
  const Rx = [[1, 0, 0], [0, Math.cos(x), -Math.sin(x)], [0, Math.sin(x), Math.cos(x)]];
  const Ry = [[Math.cos(y), 0, Math.sin(y)], [0, 1, 0], [-Math.sin(y), 0, Math.cos(y)]];
  const Rz = [[Math.cos(z), -Math.sin(z), 0], [Math.sin(z), Math.cos(z), 0], [0, 0, 1]];
  const M = mul(mul(Rx, Ry), Rz);
  return [M[0][0], M[1][0], M[0][1], M[1][1]];
}

export function poseCSS(pose) {
  const p = typeof pose === 'string' ? poses[pose] : pose;
  if (!p) return '';
  return `perspective(2400px)${p.x ? ` rotateX(${p.x}deg)` : ''}${p.y ? ` rotateY(${p.y}deg)` : ''}${p.z ? ` rotateZ(${p.z}deg)` : ''}`;
}

const radiusCSS = (s) => {
  const rs = Array.isArray(s.r) ? s.r : [s.r, s.r, s.r, s.r];
  const h = rs.map((r) => `${n((Math.min(r, s.w / 2) / s.w) * 100)}%`).join(' ');
  const v = rs.map((r) => `${n((Math.min(r, s.h / 2) / s.h) * 100)}%`).join(' ');
  return `${h} / ${v}`;
};

// Inline style strings shared by every wrapper, so React, Vue, Svelte and the element agree.
export function styles(L) {
  const s = L.screen;
  return {
    root: `position:relative;display:block;width:100%;aspect-ratio:${n(L.width)}/${n(L.height)};line-height:0;`,
    layer: 'position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;',
    screen: `position:absolute;left:${n((s.x / L.width) * 100)}%;top:${n((s.y / L.height) * 100)}%;width:${n((s.w / L.width) * 100)}%;height:${n((s.h / L.height) * 100)}%;border-radius:${radiusCSS(s)};overflow:hidden;line-height:normal;container-type:size;`,
    image: (fit = 'cover', position = 'top') => `display:block;width:100%;height:100%;object-fit:${fit};object-position:${position};`,
  };
}

// A complete HTML string. `content` is any markup for the screen; `src` is a shortcut for one image.
export function html(id, opts = {}) {
  const L = layers(id, opts);
  const st = styles(L);
  const inner = opts.content != null ? opts.content
    : opts.src ? `<img src="${esc(opts.src)}" alt="${esc(opts.alt || '')}" style="${st.image(opts.fit, opts.position)}"${opts.lazy === false ? '' : ' loading="lazy"'}>` : '';
  const pose = poseCSS(opts.pose);
  return `<span class="lunetta${opts.class ? ' ' + esc(opts.class) : ''}" data-frame="${L.id}" style="${st.root}${pose ? `transform:${pose};` : ''}"><span style="${st.layer}">${L.under}</span><span class="lunetta-screen" style="${st.screen}">${inner}</span>${L.over ? `<span style="${st.layer}">${L.over}</span>` : ''}</span>`;
}

const backgrounds = {
  moon: ['#f4f5f7', '#dfe2e8'],
  dusk: ['#f6d5c4', '#b9a7e0'],
  mint: ['#d9f2e3', '#a8d8cf'],
  ember: ['#ffd9a8', '#f08a6b'],
  ocean: ['#bfe0ff', '#6f8fe8'],
  night: ['#23262f', '#0c0d11'],
  rosewater: ['#fde2e4', '#e6c1d8'],
  lemon: ['#fbf3c0', '#f1d98a'],
};
export const backdropNames = Object.keys(backgrounds);
export const backdrop = (name) => backgrounds[name] || null;

// One self-contained SVG: frame, picture and shadow together. This is what a README can show.
/** Frame a screenshot in a phone, laptop or browser window.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function svg(id, opts = {}) {
  const uid = uidOf(id, opts);
  const L = layers(id, { ...opts, uid });
  const W = L.width, H = L.height, s = L.screen;
  const clip = `<clipPath id="${uid}c"><path d="${rr(s.x, s.y, s.w, s.h, s.r)}"/></clipPath>`;
  let picture = '';
  if (opts.src) {
    const fit = opts.fit || 'cover';
    const pos = opts.position || 'top';
    const yAlign = pos === 'bottom' ? 'YMax' : pos === 'center' ? 'YMid' : 'YMin';
    const scroll = opts.scroll && opts.imageWidth && opts.imageHeight;
    if (scroll) {
      const ih = (s.w * opts.imageHeight) / opts.imageWidth;
      const travel = Math.max(0, ih - s.h);
      const dur = opts.scrollDuration || Math.max(6, Math.round(travel / s.h * 5) + 4);
      picture = `<g clip-path="url(#${uid}c)"><image href="${esc(opts.src)}" x="${n(s.x)}" y="${n(s.y)}" width="${n(s.w)}" height="${n(ih)}" preserveAspectRatio="none">${travel > 1 ? `<animate attributeName="y" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.12;0.5;0.62;1" keySplines="0 0 1 1;0.45 0 0.55 1;0 0 1 1;0.45 0 0.55 1" values="${n(s.y)};${n(s.y)};${n(s.y - travel)};${n(s.y - travel)};${n(s.y)}"/>` : ''}</image></g>`;
    } else {
      const par = fit === 'fill' ? 'none' : `xMid${yAlign} ${fit === 'contain' ? 'meet' : 'slice'}`;
      picture = `<image href="${esc(opts.src)}" x="${n(s.x)}" y="${n(s.y)}" width="${n(s.w)}" height="${n(s.h)}" preserveAspectRatio="${par}" clip-path="url(#${uid}c)"/>`;
    }
  }
  const m = poseMatrix(opts.pose);
  const rot = opts.rotate ? (opts.rotate * Math.PI) / 180 : 0;
  let M = m || [1, 0, 0, 1];
  if (rot) {
    const [a, b, c, d] = M, co = Math.cos(rot), si = Math.sin(rot);
    M = [co * a - si * b, si * a + co * b, co * c - si * d, si * c + co * d];
  }
  const corners = [[-W / 2, -H / 2], [W / 2, -H / 2], [W / 2, H / 2], [-W / 2, H / 2]].map(([x, y]) => [M[0] * x + M[2] * y, M[1] * x + M[3] * y]);
  const bw = Math.max(...corners.map((p) => p[0])) - Math.min(...corners.map((p) => p[0]));
  const bh = Math.max(...corners.map((p) => p[1])) - Math.min(...corners.map((p) => p[1]));
  const big = Math.max(bw, bh);
  const hasBg = opts.background && opts.background !== 'transparent' && opts.background !== 'none';
  const pad = opts.padding != null ? big * opts.padding : Math.max(L.pad, hasBg ? big * 0.09 : 0);
  const vw = bw + pad * 2, vh = bh + pad * 2;
  let bg = '';
  if (hasBg) {
    const preset = backgrounds[opts.background];
    const br = opts.backgroundRadius != null ? opts.backgroundRadius * big : 0;
    if (preset) bg = `<linearGradient id="${uid}b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${preset[0]}"/><stop offset="1" stop-color="${preset[1]}"/></linearGradient>`;
    bg = `${bg ? `<defs>${bg}</defs>` : ''}<rect width="${n(vw)}" height="${n(vh)}" rx="${n(br)}" fill="${preset ? `url(#${uid}b)` : esc(resolve(opts.background, '#ffffff'))}"/>`;
  }
  const tf = `translate(${n(vw / 2)} ${n(vh / 2)})${m || rot ? ` matrix(${M.map((v) => +v.toFixed(5)).join(' ')} 0 0)` : ''} translate(${n(-W / 2)} ${n(-H / 2)})`;
  const size = opts.width ? ` width="${n(opts.width)}" height="${n((opts.width * vh) / vw)}"` : '';
  const label = opts.alt || opts.title;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(vw)} ${n(vh)}"${size}${label ? ` role="img" aria-label="${esc(label)}"` : ''}>${bg}<defs>${L.defs}${clip}</defs><g transform="${tf}">${L.shadow ? `<g${L.turn}>${L.shadow}</g>` : ''}<g${L.turn}>${L.underInner}</g>${picture}${L.overInner ? `<g${L.turn}>${L.overInner}</g>` : ''}</g></svg>`;
}

export function list(family) {
  return Object.values(frames)
    .filter((f) => !family || f.family === family)
    .map(({ id, name, family: fam, tags = [], rotatable = false, flexible = false, colors = [], note = '' }) => ({ id, name, family: fam, tags, rotatable, flexible, colors, note }));
}

export const families = () => [...new Set(Object.values(frames).map((f) => f.family))];
