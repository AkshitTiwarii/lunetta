// Colour helpers. Everything works on #rrggbb strings so the output stays plain SVG.

export const palette = {
  graphite: '#3b3c41',
  black: '#17181a',
  silver: '#d8dadd',
  white: '#f3f4f5',
  titanium: '#8f8b85',
  midnight: '#232a38',
  starlight: '#ece4d6',
  gold: '#e2c69d',
  rose: '#e6c1bd',
  sky: '#a9c3de',
  blue: '#33539a',
  sage: '#b7cbb4',
  forest: '#2f4a3c',
  lilac: '#c8bfdd',
  purple: '#5b4a8a',
  yellow: '#f3d766',
  orange: '#f08a4b',
  red: '#c7323b',
  pink: '#f2a9c0',
  teal: '#3f8f93',
  clay: '#e3e5e9',
  sand: '#d9cdb8',
  walnut: '#7a5236',
  oak: '#c9a577',
  beige: '#ddd5c3',
  ink: '#101114',
};

const clamp = (n, a = 0, b = 255) => Math.min(b, Math.max(a, n));

export function parse(input) {
  let c = String(input || '').trim().toLowerCase();
  if (palette[c]) c = palette[c];
  if (/^#[0-9a-f]{3}$/.test(c)) c = '#' + [...c.slice(1)].map((ch) => ch + ch).join('');
  if (!/^#[0-9a-f]{6}$/.test(c)) return null;
  return [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
}

export function hex(rgb) {
  return '#' + rgb.map((n) => clamp(Math.round(n)).toString(16).padStart(2, '0')).join('');
}

export function resolve(input, fallback = palette.graphite) {
  const rgb = parse(input);
  return rgb ? hex(rgb) : fallback;
}

export function mix(a, b, t) {
  const A = parse(a), B = parse(b);
  return hex(A.map((n, i) => n + (B[i] - n) * t));
}

export const lighten = (c, t) => mix(c, '#ffffff', t);
export const darken = (c, t) => mix(c, '#000000', t);

export function luminance(c) {
  const [r, g, b] = parse(c).map((n) => {
    n /= 255;
    return n <= 0.03928 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const isDark = (c) => luminance(c) < 0.3;
