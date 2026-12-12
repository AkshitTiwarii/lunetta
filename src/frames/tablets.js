// Tablets and readers, built on the same slab generator as the phones.
import { slab, grow, reframe } from './phones.js';
import { R, C, P, L, n, rr } from '../shapes.js';

const COLORS = ['silver', 'graphite', 'starlight', 'sky', 'rose', 'lilac', 'sage', 'yellow', 'black', 'white'];
const def = (id, name, params, extra = {}) => ({
  id, name, family: 'tablet', rotatable: true, colors: COLORS, tags: [], make: () => slab({ buttons: 'tablet', cutout: 'none', mm: 180, ...params }), ...extra,
});

function bumper({ parts, bx, o, H }) {
  const i = parts.findIndex((p) => p.role === 'shell');
  const g = 38;
  parts.splice(i, 0, R('shellDark', bx - g + 6, H * 0.36, g, H * 0.28, 18), R('shellDark', bx + o.w - 6, H * 0.36, g, H * 0.28, 18));
}

function pageKeys({ parts, bx, o, H }) {
  parts.push(R('groove', bx + o.w / 2 - 44, H - o.chin / 2 - 13, 88, 8, 4));
}

const behind = (parts, ...items) => parts.splice(parts.findIndex((p) => p.role === 'shell'), 0, ...items);

// A landscape tablet held up by a desk arm.
function onStand() {
  const neck = 150;
  const spec = slab({
    w: 1120, h: 800, r: 40, band: 5, bezel: 24, sr: 16, cutout: 'none', buttons: 'none', cam: 'top', mm: 250,
    extra: ({ parts, bx, o, H }) => {
      const cx = bx + o.w / 2;
      behind(parts, R('shellH', cx - 62, H - 60, 124, neck + 40, 8), R('shellH', cx - 270, H + neck - 28, 540, 28, [14, 14, 6, 6]), R('shade', cx - 262, H + neck - 8, 524, 8, [0, 0, 6, 6]));
    },
  });
  const W = spec.w, H = spec.h;
  return { ...spec, h: H + neck, outline: `${rr(0, 0, W, H, 40)}${rr(W / 2 - 270, H + neck - 28, 540, 28, 10)}`, ground: { cx: W / 2, cy: H + neck, rx: 300, ry: 12 } };
}

// A portrait tablet on a shop counter, with a card reader beside the post.
function onCounter() {
  const post = 170;
  const spec = slab({
    w: 700, h: 960, r: 40, band: 5, bezel: 24, sr: 14, cutout: 'none', buttons: 'none', cam: 'top', mm: 180,
    extra: ({ parts, bx, o, H }) => {
      const cx = bx + o.w / 2;
      behind(parts,
        R('shellH', cx - 54, H - 60, 108, post + 30, 8),
        R('shellDark', cx + 74, H + 26, 150, 96, 14),
        R('key', cx + 92, H + 46, 114, 10, 5),
        R('shellH', cx - 250, H + post - 34, 500, 34, [16, 16, 6, 6]),
        R('shade', cx - 242, H + post - 9, 484, 9, [0, 0, 6, 6]));
    },
  });
  const W = spec.w, H = spec.h;
  return { ...spec, h: H + post, outline: `${rr(0, 0, W, H, 40)}${rr(W / 2 - 250, H + post - 34, 500, 34, 10)}`, ground: { cx: W / 2, cy: H + post, rx: 280, ry: 12 } };
}

function pen({ parts, bx, o }) {
  const x = bx + o.w + 12, y = 250, h = 500;
  parts.push(R('shellLight', x, y, 20, h, 10));
  parts.push(R('key', x, y + 58, 20, 9, 2));
  parts.push(P('shellDark', `M${n(x + 1)} ${n(y + h - 6)}h18l-9 34z`));
}

function sketch() {
  const spec = slab({ w: 820, h: 1120, r: 44, band: 5, bezel: 24, sr: 18, cutout: 'none', buttons: 'tablet', cam: 'top', mm: 190, extra: pen });
  return { ...spec, w: spec.w + 36, outline: rr(0, 0, spec.w, spec.h, 44) };
}

function note() {
  const w = 760, h = 1000, band = 4, bezel = 26, grip = 76;
  const spec = slab({ w, h, r: 20, band, bezel, sr: 3, cutout: 'none', buttons: 'none', face: true, mm: 190 });
  reframe(spec, band + bezel + grip, band + bezel, w - (band + bezel) * 2 - grip, h - (band + bezel) * 2, 3);
  spec.parts.push(R('shellDark', band, band, grip + 4, h - band * 2, [16, 0, 0, 16]));
  spec.parts.push(L('hair', band + grip + 4, band + 20, band + grip + 4, h - band - 20, { sw: 1.2 }));
  spec.parts.push(R('key', band + 30, h / 2 - 60, 16, 120, 8));
  return spec;
}

function rugged() {
  const g = 16;
  const spec = slab({
    w: 860, h: 1160, r: 34, band: 24, bezel: 20, top: 16, chin: 74, sr: 6, cutout: 'none', buttons: 'none', face: true, mm: 210,
    extra: ({ parts, bx, o, H, cx }) => {
      const c = 150;
      behind(parts,
        R('shellDark', bx - g, -g, c, c, 44), R('shellDark', bx + o.w + g - c, -g, c, c, 44),
        R('shellDark', bx - g, H + g - c, c, c, 44), R('shellDark', bx + o.w + g - c, H + g - c, c, c, 44),
        R('shellDark', bx - g + 4, H * 0.38, g + 8, H * 0.24, 8), R('shellDark', bx + o.w - 12, H * 0.38, g + 8, H * 0.24, 8));
      for (const [x, y] of [[bx + 13, 60], [bx + o.w - 13, 60], [bx + 13, H - 60], [bx + o.w - 13, H - 60]]) parts.push(C('groove', x, y, 4.6));
      const y = H - o.band - o.bezel - o.chin / 2 + 4;
      for (const dx of [-110, 0, 110]) parts.push(R('key', cx + dx - 38, y - 13, 76, 26, 8));
    },
  });
  return grow(spec, { l: g, t: g, r: g, b: g });
}

function handle() {
  const up = 138;
  const spec = slab({
    w: 720, h: 900, r: 90, band: 40, bezel: 16, sr: 12, cutout: 'none', buttons: 'none', mm: 190,
    extra: ({ parts, bx, o }) => {
      const cx = bx + o.w / 2;
      behind(parts, P('shell', `${rr(cx - 210, -up, 420, 250, 96)}${rr(cx - 154, -up + 50, 308, 200, 52)}`, { evenodd: true }));
    },
  });
  return grow(spec, { t: up });
}

export const tablets = [
  def('tablet', 'Tablet', { w: 800, h: 1100, r: 46, band: 5, bezel: 26, sr: 20, cam: 'top' }, { tags: ['modern'], note: 'An even bezel all the way round.' }),
  def('tablet-pro', 'Tablet Pro', { w: 900, h: 1200, r: 42, band: 4, bezel: 19, sr: 22, cam: 'side', mm: 215 }, { tags: ['large', 'thin bezel'] }),
  def('tablet-mini', 'Tablet Mini', { w: 620, h: 900, r: 44, band: 5, bezel: 23, sr: 20, cam: 'top', mm: 135 }, { tags: ['small'] }),
  def('tablet-wide', 'Tablet Wide', { w: 740, h: 1180, r: 34, band: 4, bezel: 20, sr: 14, cam: 'side', buttons: 'android', mm: 165 }, { tags: ['android', '16:10'] }),
  def('tablet-classic', 'Tablet Classic', { w: 790, h: 1110, r: 52, band: 5, bezel: 24, top: 62, chin: 62, sr: 2, home: true, cam: null }, { tags: ['home button', 'older'] }),
  def('tablet-kids', 'Tablet Kids', { w: 700, h: 960, r: 110, band: 44, bezel: 20, sr: 10, face: false, buttons: 'none', extra: bumper, mm: 190 }, { tags: ['bumper', 'chunky'], colors: ['sky', 'pink', 'yellow', 'sage', 'orange', 'red'] }),
  def('reader', 'Reader', { w: 620, h: 860, r: 30, band: 5, bezel: 36, chin: 62, sr: 3, face: true, buttons: 'none', extra: pageKeys, mm: 125 }, { tags: ['e-ink', 'book'], colors: ['graphite', 'black', 'white', 'sage', 'sky', 'starlight'] }),
  def('reader-slim', 'Reader Slim', { w: 640, h: 880, r: 22, band: 4, bezel: 30, sr: 3, face: true, buttons: 'none', mm: 125 }, { tags: ['e-ink', 'flush'], colors: ['graphite', 'black', 'white', 'sage', 'sky'] }),
  def('tablet-stand', 'Tablet Stand', {}, { tags: ['landscape', 'desk', 'arm'], rotatable: false, make: onStand, note: 'A landscape tablet floating on a desk stand.' }),
  def('tablet-counter', 'Tablet Counter', {}, { tags: ['shop', 'checkout', 'stand'], rotatable: false, make: onCounter, colors: ['white', 'graphite', 'silver', 'black'], note: 'A checkout tablet with a card reader, for shop and restaurant screens.' }),
  def('tablet-sketch', 'Tablet Sketch', {}, { tags: ['pen', 'stylus', 'drawing'], make: sketch, note: 'A stylus clings to the right edge.' }),
  def('tablet-note', 'Tablet Note', {}, { tags: ['e-ink', 'writing', 'grip'], make: note, colors: ['graphite', 'white', 'black', 'sand', 'sage'], note: 'A paper tablet with a wide grip down one side.' }),
  def('tablet-rugged', 'Tablet Rugged', {}, { tags: ['tough', 'field', 'bumpers'], make: rugged, colors: ['graphite', 'black', 'yellow', 'orange', 'forest'] }),
  def('tablet-handle', 'Tablet Handle', {}, { tags: ['kids', 'carry', 'chunky'], rotatable: false, make: handle, colors: ['sky', 'pink', 'yellow', 'sage', 'orange', 'red'] }),
];
