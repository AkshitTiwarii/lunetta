// A finish turns roles into paint. Three finishes ship: real, clay and line.
import { palette, resolve, lighten, darken, mix, isDark } from './color.js';

export const finishes = ['real', 'clay', 'line'];

// Roles that only make sense with shading are dropped by the flatter finishes.
const SKIP_LINE = new Set(['hard', 'shellEdge', 'bezel', 'face', 'light', 'glare', 'led', 'groove', 'lens', 'shade', 'paperShade']);
const SKIP_CLAY = new Set(['shellEdge', 'light', 'glare', 'shade']);

export function makeFinish(name, o) {
  const u = o.u;
  const grad = o.grad;

  if (name === 'line') {
    const s = o.color === 'currentColor' ? 'currentColor' : resolve(o.color, palette.ink);
    const fillable = new Set(['shell', 'shellH', 'shellFlat', 'window', 'paper', 'band', 'wood']);
    const sw = u * 2.4;
    return (part) => {
      const role = part.role;
      if (SKIP_LINE.has(role)) return null;
      if (part.text != null) return { fill: s, 'fill-opacity': role === 'textStrong' ? 1 : 0.7 };
      if (role === 'inkFill') return { fill: s };
      const thin = ['key', 'home', 'hair', 'field', 'chromeAlt', 'icon', 'mat', 'chrome', 'ink', 'tape', 'dotR', 'dotY', 'dotG'].includes(role);
      return {
        fill: fillable.has(role) && o.fill ? o.fill : 'none',
        stroke: s,
        'stroke-width': (part.sw || 1) * (thin ? sw * 0.6 : sw),
        'stroke-linejoin': 'round',
        'stroke-linecap': 'round',
      };
    };
  }

  if (name === 'clay') {
    const c = resolve(o.color, palette.clay);
    const dark = isDark(c);
    const sh = (t) => (dark ? lighten(c, t * 1.5) : darken(c, t));
    const hi = (t) => (dark ? lighten(c, t * 0.5) : lighten(c, t));
    const flat = {
      shell: () => grad('v', [[0, hi(0.06)], [1, dark ? darken(c, 0.08) : darken(c, 0.035)]]),
      shellFlat: c,
      shellH: () => grad('h', [[0, sh(0.05)], [0.5, hi(0.03)], [1, sh(0.05)]]),
      shellDark: sh(0.12),
      shellLight: hi(0.3),
      bezel: sh(0.065),
      screen: dark ? lighten(c, 0.16) : lighten(c, 0.62),
      cutout: sh(0.15),
      lens: sh(0.24),
      button: sh(0.08),
      groove: sh(0.12),
      led: sh(0.22),
      key: sh(0.1),
      home: sh(0.13),
      accent: sh(0.2),
      keyDark: sh(0.14),
      face: c,
      fabric: sh(0.09),
      band: sh(0.05),
      chrome: c,
      chromeAlt: dark ? lighten(c, 0.14) : lighten(c, 0.45),
      field: dark ? lighten(c, 0.1) : lighten(c, 0.55),
      window: dark ? lighten(c, 0.16) : lighten(c, 0.62),
      dotR: sh(0.16), dotY: sh(0.16), dotG: sh(0.16),
      paper: hi(0.5),
      paperShade: sh(0.05),
      mat: hi(0.6),
      wood: c,
      tape: sh(0.1),
    };
    const ink = dark ? lighten(c, 0.6) : darken(c, 0.42);
    return (part) => {
      const role = part.role;
      if (SKIP_CLAY.has(role)) return null;
      if (part.text != null) return { fill: ink, 'fill-opacity': role === 'textStrong' ? 0.95 : 0.7 };
      if (role === 'inkFill') return { fill: ink };
      if (role === 'hard') return { fill: sh(0.2) };
      if (role === 'hair' || role === 'icon' || role === 'ink') {
        return { fill: 'none', stroke: ink, 'stroke-opacity': role === 'hair' ? 0.22 : role === 'ink' ? 0.9 : 0.6, 'stroke-width': (part.sw || 1) * u * 1.6, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
      }
      const f = flat[role] ?? c;
      return { fill: typeof f === 'function' ? f() : f };
    };
  }

  // real
  const c = resolve(o.color, palette.graphite);
  const band = resolve(o.band, isDark(c) ? lighten(c, 0.08) : darken(c, 0.12));
  const whiteBezel = o.bezel === 'white';
  const chromeBase = o.chromeColor ? resolve(o.chromeColor) : o.theme === 'dark' ? '#2a2b30' : '#eceef1';
  const cd = isDark(chromeBase);
  const ink = cd ? '#ffffff' : '#0b0d12';
  const paint = {
    shell: () => ({ fill: grad('v', [[0, lighten(c, 0.13)], [0.5, c], [1, darken(c, 0.1)]]), stroke: darken(c, 0.32), 'stroke-width': u }),
    shellFlat: () => ({ fill: c }),
    shellH: () => ({ fill: grad('h', [[0, darken(c, 0.22)], [0.08, lighten(c, 0.12)], [0.5, c], [0.92, lighten(c, 0.12)], [1, darken(c, 0.24)]]), stroke: darken(c, 0.3), 'stroke-width': u * 0.8 }),
    shellEdge: () => ({ fill: 'none', stroke: lighten(c, 0.42), 'stroke-opacity': 0.55, 'stroke-width': u }),
    shellDark: () => ({ fill: grad('v', [[0, darken(c, 0.3)], [1, darken(c, 0.48)]]) }),
    shellLight: () => ({ fill: lighten(c, 0.22) }),
    bezel: () => ({ fill: whiteBezel ? '#f5f5f3' : '#08090b' }),
    screen: () => ({ fill: '#0c0d11' }),
    cutout: () => ({ fill: '#030304' }),
    lens: () => ({ fill: grad('r', [[0, '#3a4c74'], [0.45, '#0d1322'], [1, '#020203']]) }),
    button: () => ({ fill: grad('v', [[0, lighten(c, 0.05)], [1, darken(c, 0.2)]]), stroke: darken(c, 0.34), 'stroke-width': u * 0.8 }),
    groove: () => ({ fill: '#000000', 'fill-opacity': 0.32 }),
    shade: () => ({ fill: '#000000', 'fill-opacity': 0.12 }),
    light: () => ({ fill: '#ffffff', 'fill-opacity': 0.4 }),
    led: () => ({ fill: '#62e08c' }),
    key: () => ({ fill: isDark(c) ? lighten(c, 0.12) : darken(c, 0.14) }),
    keyDark: () => ({ fill: '#1b1c20' }),
    accent: () => ({ fill: resolve(o.accent, '#f0703c') }),
    face: () => ({ fill: grad('v', [[0, lighten(c, 0.03)], [1, darken(c, 0.07)]]) }),
    home: () => ({ fill: '#0b0c0e', stroke: '#ffffff', 'stroke-opacity': 0.22, 'stroke-width': u * 1.2 }),
    fabric: () => ({ fill: grad('v', [[0, mix(c, '#7a7d85', 0.55)], [1, mix(c, '#4b4e55', 0.6)]]) }),
    band: () => ({ fill: grad('h', [[0, darken(band, 0.2)], [0.5, band], [1, darken(band, 0.2)]]) }),
    chrome: () => ({ fill: chromeBase }),
    chromeAlt: () => ({ fill: cd ? lighten(chromeBase, 0.1) : '#ffffff' }),
    field: () => ({ fill: cd ? darken(chromeBase, 0.3) : mix(chromeBase, '#ffffff', 0.85), stroke: ink, 'stroke-opacity': 0.07, 'stroke-width': u }),
    window: () => ({ fill: o.theme === 'dark' ? '#16171a' : '#ffffff', stroke: ink, 'stroke-opacity': cd ? 0.5 : 0.16, 'stroke-width': u }),
    dotR: () => ({ fill: '#ff5f57' }),
    dotY: () => ({ fill: '#febc2e' }),
    dotG: () => ({ fill: '#28c840' }),
    paper: () => ({ fill: grad('v', [[0, '#fdfcf8'], [1, '#f4f1e8']]), stroke: '#000000', 'stroke-opacity': 0.08, 'stroke-width': u }),
    paperShade: () => ({ fill: '#000000', 'fill-opacity': 0.06 }),
    mat: () => ({ fill: '#f7f4ec', stroke: '#000000', 'stroke-opacity': 0.1, 'stroke-width': u }),
    wood: () => ({ fill: grad('d', [[0, lighten(c, 0.1)], [0.5, c], [1, darken(c, 0.16)]]), stroke: darken(c, 0.35), 'stroke-width': u }),
    tape: () => ({ fill: '#ecd9a0', 'fill-opacity': 0.82 }),
    glare: () => ({ fill: grad('d', [[0, '#ffffff', 0.2], [0.55, '#ffffff', 0.04], [1, '#ffffff', 0]]) }),
  };
  return (part) => {
    const role = part.role;
    if (part.text != null) return { fill: ink, 'fill-opacity': role === 'textStrong' ? 0.88 : 0.55 };
    if (role === 'hair') return { fill: 'none', stroke: ink, 'stroke-opacity': 0.12, 'stroke-width': (part.sw || 1) * u };
    if (role === 'ink') return { fill: 'none', stroke: ink, 'stroke-width': (part.sw || 1) * u * 1.6, 'stroke-linejoin': 'round' };
    if (role === 'inkFill' || role === 'hard') return { fill: ink };
    if (role === 'icon') return { fill: 'none', stroke: ink, 'stroke-opacity': 0.5, 'stroke-width': (part.sw || 1) * u * 1.7, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' };
    return (paint[role] || paint.shellFlat)();
  };
}
