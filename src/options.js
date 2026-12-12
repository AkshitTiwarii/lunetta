// The option names every wrapper accepts, in one place.
export const OPTION_KEYS = [
  'finish', 'color', 'band', 'accent', 'bezel', 'fill', 'theme', 'shadow', 'landscape', 'glare',
  'ratio', 'url', 'title', 'tabs', 'caption', 'radius', 'uid',
];

export const pick = (props) => {
  const o = {};
  for (const k of OPTION_KEYS) if (props[k] != null && props[k] !== false && props[k] !== '') o[k] = props[k];
  return o;
};

// "position:relative;display:block" to { position: 'relative', display: 'block' } for React and Vue.
export const styleObject = (css) => {
  const o = {};
  for (const rule of css.split(';')) {
    const i = rule.indexOf(':');
    if (i < 0) continue;
    const k = rule.slice(0, i).trim().replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    o[k] = rule.slice(i + 1).trim();
  }
  return o;
};
