// Monitors, televisions and other big screens.
import { R, C, E, P, L, n } from '../shapes.js';
import { ratioOf } from '../ratio.js';

const COLORS = ['graphite', 'black', 'silver', 'white', 'midnight', 'starlight'];

export function display(p = {}) {
  const o = { sw: 1600, ratio: 16 / 9, side: 10, top: 10, bottom: 22, band: 3, r: 10, chin: 0, stand: 'neck', sr: 0, led: false, ...p };
  const sh = o.sw / o.ratio;
  const W = o.sw + (o.side + o.band) * 2;
  const panelH = sh + o.top + o.bottom + o.band * 2 + o.chin;
  const cx = W / 2;
  const parts = [];
  let H = panelH;
  const under = [];
  if (o.stand === 'neck') {
    const nw = W * 0.085, nh = panelH * 0.17, fw = W * 0.3, fh = Math.max(12, W * 0.009);
    under.push(R('shellH', cx - nw / 2, panelH - 6, nw, nh + 6, 0));
    under.push(R('shade', cx - nw / 2, panelH, nw, nh * 0.3, 0));
    under.push(R('shellH', cx - fw / 2, panelH + nh - 2, fw, fh, [fh * 0.6, fh * 0.6, 3, 3]));
    H = panelH + nh + fh - 2;
  } else if (o.stand === 'studio') {
    const nw = W * 0.2, nh = panelH * 0.2, fh = Math.max(10, W * 0.007);
    under.push(R('shellH', cx - nw / 2, panelH - 6, nw, nh + 6, 0));
    under.push(R('shade', cx - nw / 2, panelH, nw, nh * 0.35, 0));
    under.push(R('shellH', cx - nw * 0.62, panelH + nh - 2, nw * 1.24, fh, [3, 3, 2, 2]));
    H = panelH + nh + fh - 2;
  } else if (o.stand === 'aio') {
    const nh = panelH * 0.15, fh = Math.max(10, W * 0.008);
    under.push(P('shellH', `M${n(cx - W * 0.075)} ${n(panelH - 4)}H${n(cx + W * 0.075)}L${n(cx + W * 0.105)} ${n(panelH + nh)}H${n(cx - W * 0.105)}Z`));
    under.push(P('shade', `M${n(cx - W * 0.075)} ${n(panelH)}H${n(cx + W * 0.075)}l${n(W * 0.01)} ${n(nh * 0.35)}H${n(cx - W * 0.085)}Z`));
    under.push(R('shellH', cx - W * 0.13, panelH + nh - 2, W * 0.26, fh, [3, 3, 2, 2]));
    H = panelH + nh + fh - 2;
  } else if (o.stand === 'feet') {
    const fh = panelH * 0.06;
    for (const fx of [W * 0.2, W * 0.8]) {
      under.push(P('shellH', `M${n(fx - 9)} ${n(panelH - 3)}h18l${n(W * 0.03)} ${n(fh)}h-12l${n(-W * 0.03 + 3)} ${n(-fh * 0.7)}l${n(-W * 0.03 + 3)} ${n(fh * 0.7)}h-12Z`));
    }
    H = panelH + fh - 3;
  } else if (o.stand === 'pole') {
    const nw = W * 0.2, nh = panelH * 0.42, fh = 16;
    under.push(R('shellH', cx - nw / 2, panelH - 6, nw, nh + 6, 0));
    under.push(R('shade', cx - nw / 2, panelH, nw, 28, 0));
    under.push(R('shellH', cx - W * 0.42, panelH + nh - 2, W * 0.84, fh, [8, 8, 3, 3]));
    H = panelH + nh + fh - 2;
  } else if (o.stand === 'arm') {
    const pw = W * 0.042, nh = panelH * 0.36, jw = W * 0.15;
    under.push(R('shellH', cx - pw / 2, panelH - 6, pw, nh + 6, 0));
    under.push(R('shade', cx - pw / 2, panelH, pw, nh * 0.2, 0));
    under.push(R('shellDark', cx - pw, panelH + nh * 0.42, pw * 2, nh * 0.12, 4));
    under.push(R('shellH', cx - jw / 2, panelH + nh - 2, jw, 16, 4));
    under.push(R('shellDark', cx - W * 0.34, panelH + nh + 14, W * 0.68, 34, 5));
    under.push(R('shellH', cx - jw * 0.36, panelH + nh + 48, jw * 0.72, 16, 4));
    under.push(R('shellH', cx - 8, panelH + nh + 64, 16, 28, 0));
    under.push(R('button', cx - 30, panelH + nh + 90, 60, 16, 8));
    H = panelH + nh + 106;
  } else if (o.stand === 'cart') {
    const nh = panelH * 0.78, gap = W * 0.075, pw = W * 0.022;
    for (const px of [cx - gap, cx + gap]) under.push(R('shellH', px - pw / 2, panelH - 6, pw, nh + 6, 0));
    under.push(R('shade', cx - gap - pw / 2, panelH, gap * 2 + pw, 22, 0));
    under.push(R('shellH', cx - W * 0.2, panelH + nh * 0.42, W * 0.4, 16, 4));
    under.push(R('shellDark', cx - W * 0.2, panelH + nh * 0.42 + 16, W * 0.4, 8, [0, 0, 4, 4]));
    under.push(R('shellH', cx - W * 0.33, panelH + nh - 2, W * 0.66, 26, 13));
    for (const wx of [cx - W * 0.3, cx - W * 0.12, cx + W * 0.12, cx + W * 0.3]) under.push(C('keyDark', wx, panelH + nh + 40, 20));
    H = panelH + nh + 60;
  } else if (o.stand === 'vee') {
    const nw = W * 0.05, nh = panelH * 0.2, sp = W * 0.17, t = W * 0.016;
    under.push(R('shellH', cx - nw / 2, panelH - 16, nw, nh * 0.55 + 16, 0));
    under.push(R('shade', cx - nw / 2, panelH - 10, nw, nh * 0.25, 0));
    under.push(P('shellH', `M${n(cx - nw / 2)} ${n(panelH + nh * 0.4)}H${n(cx + nw / 2)}L${n(cx + sp)} ${n(panelH + nh - t)}V${n(panelH + nh)}H${n(cx + sp - t * 2.2)}L${n(cx)} ${n(panelH + nh * 0.72)}L${n(cx - sp + t * 2.2)} ${n(panelH + nh)}H${n(cx - sp)}V${n(panelH + nh - t)}Z`));
    H = panelH + nh;
  }
  parts.push(...under);
  parts.push(R('shell', 0, 0, W, panelH, o.r));
  parts.push(R('bezel', o.band, o.band, W - o.band * 2, sh + o.top + o.bottom, [o.r - o.band, o.r - o.band, o.chin ? 0 : o.r - o.band, o.chin ? 0 : o.r - o.band]));
  const sx = o.band + o.side, sy = o.band + o.top;
  parts.push(R('screen', sx, sy, o.sw, sh, o.sr));
  if (o.led) parts.push(C('led', W - 46, panelH - (o.bottom + o.band) / 2 - (o.chin ? o.chin / 2 - o.bottom / 2 : 0), 3.2));
  if (o.cam) parts.push(C('lens', cx, o.band + o.top / 2, Math.min(4.4, o.top * 0.2)));
  if (o.extra) o.extra({ parts, o, W, H, panelH, cx, sx, sy, sh });
  return {
    w: W, h: H, radius: o.r, outline: R('x', 0, 0, W, panelH, o.r).d,
    ground: { cx, cy: H, rx: W * (o.stand === 'none' ? 0.46 : 0.26), ry: Math.max(H * 0.014, 8) },
    screen: { x: sx, y: sy, w: o.sw, h: sh, r: o.sr }, parts, mm: o.mm || 600, color: o.color || 'graphite',
  };
}

const def = (id, name, params, extra = {}) => ({ id, name, family: 'display', colors: COLORS, tags: [], make: () => display(params), ...extra });

function officeButtons({ parts, W, panelH, o }) {
  for (let i = 0; i < 4; i++) parts.push(R('groove', W - 150 + i * 22, panelH - o.bottom / 2 - 5, 12, 5, 2.5));
}

function crt(opts = {}) {
  const W = 1000, H = 900, parts = [];
  parts.push(R('shellDark', 270, 790, 460, 60, [0, 0, 12, 12]));
  parts.push(R('shellH', 190, 842, 620, 30, 9));
  parts.push(R('shell', 0, 0, W, 800, 38));
  parts.push(R('shade', 34, 34, W - 68, 690, 30));
  parts.push(R('bezel', 62, 58, W - 124, 624, 64));
  parts.push(R('screen', 104, 96, 792, 548, 54));
  parts.push(R('button', 800, 728, 96, 30, 7));
  parts.push(C('led', 770, 743, 6));
  for (let i = 0; i < 5; i++) parts.push(R('groove', 104 + i * 34, 734, 22, 18, 4));
  void opts;
  return { w: W, h: H, radius: 38, outline: R('x', 0, 0, W, 800, 38).d, ground: { cx: 500, cy: H, rx: 330, ry: 12 }, screen: { x: 104, y: 96, w: 792, h: 548, r: 54 }, parts, color: 'beige', mm: 420 };
}

function tvRetro() {
  const W = 1240, H = 900, parts = [];
  parts.push(P('shellDark', `M150 800l-46 100h38l68-100Z`));
  parts.push(P('shellDark', `M1090 800l46 100h-38l-68-100Z`));
  parts.push(R('wood', 0, 0, W, 810, 44));
  parts.push(R('bezel', 46, 46, 860, 718, 70));
  parts.push(R('shade', 70, 70, 812, 670, 110));
  parts.push(R('screen', 92, 92, 768, 626, 104));
  parts.push(R('shade', 940, 46, 254, 718, 26));
  for (const cy of [150, 300]) {
    parts.push(C('shellH', 1067, cy, 58));
    parts.push(C('shade', 1067, cy, 58));
    parts.push(R('keyDark', 1061, cy - 52, 12, 52, 5));
  }
  for (let i = 0; i < 12; i++) parts.push(R('groove', 968, 420 + i * 27, 198, 11, 5.5));
  return { w: W, h: H, radius: 44, outline: R('x', 0, 0, W, 810, 44).d, ground: { cx: 620, cy: H, rx: 520, ry: 12 }, screen: { x: 92, y: 92, w: 768, h: 626, r: 104 }, parts, color: 'walnut', mm: 700 };
}

function projector(opts = {}) {
  const ratio = ratioOf(opts.ratio, 16 / 9);
  const sw = 1500, sh = sw / ratio, m = 22, W = sw + m * 2 + 60, parts = [];
  const x0 = 30;
  parts.push(R('paper', x0, 30, sw + m * 2, sh + m * 2 + 46, 0));
  parts.push(R('bezel', x0, 30, sw + m * 2, sh + m * 2 + 6, 0));
  parts.push(R('screen', x0 + m, 36 + m, sw, sh, 0));
  parts.push(R('shellH', 0, 0, W, 44, 12));
  parts.push(R('shellH', x0 - 10, sh + m * 2 + 70, sw + m * 2 + 20, 20, 10));
  parts.push(L('hair', W / 2, sh + m * 2 + 90, W / 2, sh + m * 2 + 130, { sw: 2 }));
  parts.push(C('shellDark', W / 2, sh + m * 2 + 140, 11));
  const H = sh + m * 2 + 152;
  return { w: W, h: H, radius: 0, outline: R('x', x0, 20, sw + m * 2, sh + m * 2 + 60, 0).d, screen: { x: x0 + m, y: 36 + m, w: sw, h: sh, r: 0 }, parts, color: 'white', mm: 2000 };
}

function billboard(opts = {}) {
  const ratio = ratioOf(opts.ratio, 2.4);
  const sw = 1600, sh = sw / ratio, f = 20, W = sw + f * 2, top = 70, parts = [];
  for (const px of [W * 0.3, W * 0.7]) parts.push(R('shellH', px - 22, top + sh + f * 2, 44, sh * 0.62, 0));
  parts.push(R('shellDark', 40, top + sh + f * 2, W - 80, 26, 3));
  for (let i = 0; i < 4; i++) {
    const lx = W * (0.14 + i * 0.24);
    parts.push(P('shellDark', `M${n(lx - 4)} ${top}v-46h-70v12h58v34Z`));
    parts.push(R('led', lx - 78, top - 52, 22, 20, 4, { only: ['real'] }));
    parts.push(R('shellDark', lx - 78, top - 52, 22, 20, 4, { not: ['real'] }));
  }
  parts.push(R('shell', 0, top, W, sh + f * 2, 6));
  parts.push(R('screen', f, top + f, sw, sh, 0));
  const H = top + sh + f * 2 + sh * 0.62;
  return { w: W, h: H, radius: 6, outline: R('x', 0, top, W, sh + f * 2, 6).d, ground: { cx: W / 2, cy: H, rx: W * 0.3, ry: 10 }, screen: { x: f, y: top + f, w: sw, h: sh, r: 0 }, parts, color: 'graphite', mm: 12000 };
}

function videoSeams({ parts, o, sx, sy, sh }) {
  for (const k of [1, 2]) {
    parts.push(R('cutout', sx + (o.sw * k) / 3 - 2.5, sy, 5, sh, 0, { over: true }));
    parts.push(R('cutout', sx, sy + (sh * k) / 3 - 2.5, o.sw, 5, 0, { over: true }));
  }
}

function soundbar({ parts, W, panelH }) {
  const bw = W * 0.7, bx = (W - bw) / 2, by = panelH + 64, bh = 74;
  parts.push(R('shellDark', bx, by, bw, bh, 18));
  parts.push(R('fabric', bx + 22, by + 10, bw - 44, bh - 20, 12));
  parts.push(C('led', bx + bw - 50, by + bh / 2, 4));
}

function curved() {
  const sw = 2100, sh = 900, side = 16, dip = 18, top = dip + 10, bottom = dip + 22;
  const W = sw + side * 2, pH = sh + top + bottom, cx = W / 2, parts = [];
  const nw = W * 0.05, nh = pH * 0.24, sp = W * 0.17, t = W * 0.014;
  parts.push(R('shellH', cx - nw / 2, pH - 30, nw, nh * 0.55 + 30, 0));
  parts.push(R('shade', cx - nw / 2, pH - 16, nw, nh * 0.25, 0));
  parts.push(P('shellH', `M${n(cx - nw / 2)} ${n(pH + nh * 0.4)}H${n(cx + nw / 2)}L${n(cx + sp)} ${n(pH + nh - t)}V${n(pH + nh)}H${n(cx + sp - t * 2.2)}L${n(cx)} ${n(pH + nh * 0.72)}L${n(cx - sp + t * 2.2)} ${n(pH + nh)}H${n(cx - sp)}V${n(pH + nh - t)}Z`));
  const body = (i) => `M${i} ${n(8 + i)}Q${i} ${i} ${n(8 + i)} ${n(i + 1)}Q${n(cx)} ${n(dip * 2 + i)} ${n(W - 8 - i)} ${n(i + 1)}Q${n(W - i)} ${i} ${n(W - i)} ${n(8 + i)}V${n(pH - 8 - i)}Q${n(W - i)} ${n(pH - i)} ${n(W - 8 - i)} ${n(pH - i - 1)}Q${n(cx)} ${n(pH - dip * 2 - i)} ${n(8 + i)} ${n(pH - i - 1)}Q${i} ${n(pH - i)} ${i} ${n(pH - 8 - i)}Z`;
  parts.push(P('shell', body(0)));
  parts.push(P('bezel', body(4)));
  parts.push(R('screen', side, top, sw, sh, 0));
  parts.push(C('led', W - 60, pH - 15, 3.2));
  return {
    w: W, h: pH + nh, radius: 8, outline: body(0), ground: { cx, cy: pH + nh, rx: W * 0.2, ry: 12 },
    screen: { x: side, y: top, w: sw, h: sh, r: 0 }, parts, color: 'black', mm: 860,
  };
}

function classicComputer() {
  const W = 760, H = 930, parts = [];
  parts.push(R('shellDark', 56, 870, 648, 60, [0, 0, 16, 16]));
  parts.push(R('shell', 0, 0, W, 884, [44, 44, 26, 26]));
  parts.push(R('shellEdge', 2, 2, W - 4, 880, [42, 42, 24, 24], { open: true }));
  parts.push(R('shade', 64, 64, 632, 492, 30));
  parts.push(R('bezel', 92, 88, 576, 444, 50));
  parts.push(R('screen', 124, 114, 512, 384, 34));
  parts.push(R('groove', 0, 596, W, 5, 0, { o: 0.5 }));
  parts.push(R('accent', 96, 640, 36, 36, 9));
  parts.push(R('keyDark', 420, 652, 250, 18, 9));
  parts.push(R('keyDark', 520, 644, 56, 34, 8));
  for (let i = 0; i < 9; i++) parts.push(R('groove', 96 + i * 30, 800, 18, 44, 6));
  parts.push(C('led', 664, 822, 6));
  return { w: W, h: H, radius: 44, outline: R('x', 0, 0, W, 884, 44).d, ground: { cx: W / 2, cy: H, rx: 330, ry: 11 }, screen: { x: 124, y: 114, w: 512, h: 384, r: 34 }, parts, color: 'beige', mm: 250 };
}

function arcade() {
  const W = 900, H = 1500, parts = [];
  parts.push(R('shell', 50, 990, 800, 510, [0, 0, 12, 12]));
  parts.push(R('keyDark', 330, 1090, 240, 310, 14));
  parts.push(R('accent', 376, 1150, 44, 76, 7), R('accent', 480, 1150, 44, 76, 7));
  parts.push(R('groove', 386, 1168, 24, 8, 4), R('groove', 490, 1168, 24, 8, 4));
  parts.push(R('shell', 40, 130, 820, 660, 0));
  parts.push(R('shade', 40, 130, 820, 660, 0));
  parts.push(R('bezel', 90, 176, 720, 568, 22));
  parts.push(R('screen', 130, 210, 640, 480, 28));
  parts.push(R('accent', 40, 0, 820, 140, [26, 26, 0, 0]));
  parts.push(R('shellLight', 76, 30, 748, 80, 12));
  parts.push(P('shell', 'M40 786H860L900 950H0Z'));
  parts.push(R('shellDark', 0, 948, 900, 46, [0, 0, 8, 8]));
  parts.push(E('keyDark', 230, 872, 44, 20), R('keyDark', 222, 808, 16, 62, 6), C('accent', 230, 800, 30));
  for (let i = 0; i < 3; i++) {
    parts.push(E('accent', 520 + i * 96, 846, 32, 20));
    parts.push(E('key', 496 + i * 96, 906, 32, 20));
  }
  return { w: W, h: H, radius: 26, ground: { cx: 450, cy: H, rx: 420, ry: 14 }, screen: { x: 130, y: 210, w: 640, h: 480, r: 28 }, parts, color: 'midnight', mm: 640 };
}

function cashMachine() {
  const W = 1000, H = 1290, parts = [];
  parts.push(R('shell', 0, 0, W, H, 38));
  parts.push(R('shellEdge', 2, 2, W - 4, H - 4, 36, { open: true }));
  parts.push(R('accent', 0, 0, W, 104, [38, 38, 0, 0]));
  parts.push(R('shade', 96, 160, 808, 520, 26));
  parts.push(R('bezel', 196, 190, 608, 460, 14));
  parts.push(R('screen', 220, 212, 560, 416, 6));
  for (let i = 0; i < 4; i++) {
    parts.push(R('key', 118, 244 + i * 92, 58, 46, 9));
    parts.push(R('key', 824, 244 + i * 92, 58, 46, 9));
  }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) parts.push(R('key', 120 + i * 86, 760 + j * 68, 70, 52, 10));
  for (let j = 0; j < 4; j++) parts.push(R(['dotR', 'dotY', 'dotG', 'key'][j], 392, 760 + j * 68, 96, 52, 10));
  parts.push(R('keyDark', 610, 760, 280, 78, 14), R('led', 640, 795, 220, 8, 4));
  parts.push(R('keyDark', 610, 880, 280, 44, 10), R('groove', 632, 898, 236, 8, 4));
  parts.push(C('keyDark', 750, 990, 36), C('lens', 750, 990, 20));
  parts.push(R('keyDark', 110, 1080, 780, 96, 18), R('shellLight', 140, 1116, 720, 22, 11));
  return { w: W, h: H, radius: 38, screen: { x: 220, y: 212, w: 560, h: 416, r: 6 }, parts, color: 'silver', mm: 520 };
}

function pointOfSale() {
  const W = 1100, H = 1000, parts = [];
  parts.push(R('shellDark', 110, 924, 880, 76, [6, 6, 16, 16]));
  parts.push(R('key', 490, 950, 120, 22, 11));
  parts.push(R('shell', 150, 740, 800, 196, [34, 34, 10, 10]));
  parts.push(P('shellH', 'M450 590H650L690 760H410Z'));
  parts.push(P('shade', 'M450 600H650L660 650H440Z'));
  parts.push(R('keyDark', 600, 770, 290, 24, 10));
  parts.push(P('paper', 'M630 782V690l20 -14l20 14l20 -14l20 14l20 -14l20 14l20 -14l20 14l20 -14l20 14l20 -14l20 14V782Z'));
  parts.push(R('groove', 664, 716, 150, 7, 3.5, { o: 0.5 }), R('groove', 664, 738, 110, 7, 3.5, { o: 0.5 }));
  parts.push(R('shellDark', 990, 130, 50, 350, [0, 14, 14, 0]));
  parts.push(R('groove', 1008, 150, 8, 310, 4));
  parts.push(R('shell', 90, 0, 910, 610, 30));
  parts.push(R('shellEdge', 92, 2, 906, 606, 28, { open: true }));
  parts.push(R('bezel', 104, 14, 882, 582, 20));
  parts.push(R('screen', 135, 42, 820, 512.5, 6));
  parts.push(C('led', 545, 578, 4));
  return { w: W, h: H, radius: 30, outline: R('x', 90, 0, 910, 610, 30).d + R('x', 110, 740, 880, 260, 16).d, ground: { cx: 550, cy: H, rx: 450, ry: 12 }, screen: { x: 135, y: 42, w: 820, h: 512.5, r: 6 }, parts, color: 'white', mm: 380 };
}

function totem() {
  const W = 640, H = 1690, parts = [];
  parts.push(R('shellH', 0, 1636, W, 54, [12, 12, 4, 4]));
  parts.push(R('shell', 40, 0, 560, 1650, [44, 44, 0, 0]));
  parts.push(R('shellEdge', 42, 2, 556, 1646, [42, 42, 0, 0], { open: true }));
  parts.push(R('bezel', 68, 58, 504, 872, 12));
  parts.push(R('screen', 84, 74, 472, 840, 4));
  parts.push(C('accent', 320, 1050, 30));
  for (let i = 0; i < 7; i++) parts.push(R('groove', 180, 1180 + i * 30, 280, 12, 6));
  parts.push(R('shade', 40, 1500, 560, 150, 0));
  return { w: W, h: H, radius: 44, outline: R('x', 40, 0, 560, 1650, 44).d, ground: { cx: 320, cy: H, rx: 300, ry: 12 }, screen: { x: 84, y: 74, w: 472, h: 840, r: 4 }, parts, color: 'graphite', mm: 700 };
}

function busShelter() {
  const W = 1700, H = 1500, parts = [];
  parts.push(R('shellH', 1596, 60, 44, 1416, 0));
  parts.push(R('shellDark', 1570, 1470, 96, 30, 6));
  parts.push(R('shade', 800, 190, 796, 800, 0, { o: 0.5 }));
  for (const gx of [800, 1198]) parts.push(R('shellH', gx - 7, 66, 14, 1410, 0));
  parts.push(R('shellH', 800, 984, 796, 14, 0));
  parts.push(R('shellH', 880, 1130, 640, 40, 12));
  for (const lx of [940, 1440]) parts.push(R('shellDark', lx, 1166, 24, 310, 0));
  parts.push(R('shell', 0, 0, W, 70, [20, 20, 6, 6]));
  parts.push(R('shade', 0, 44, W, 26, [0, 0, 6, 6]));
  parts.push(R('accent', 1300, 16, 250, 34, 8));
  for (const lx of [110, 590]) parts.push(R('shellH', lx, 1280, 50, 196, 0));
  for (const lx of [80, 560]) parts.push(R('shellDark', lx, 1470, 110, 30, 6));
  parts.push(R('shell', 20, 66, 710, 1240, 22));
  parts.push(R('bezel', 44, 90, 662, 1192, 8));
  parts.push(R('screen', 60, 106, 630, 1160, 0));
  return { w: W, h: H, radius: 20, outline: R('x', 0, 0, W, 70, 20).d + R('x', 20, 66, 710, 1240, 22).d, ground: { cx: W / 2, cy: H, rx: 790, ry: 12 }, screen: { x: 60, y: 106, w: 630, h: 1160, r: 0 }, parts, color: 'graphite', mm: 4200 };
}

function cinema(opts = {}) {
  const ratio = ratioOf(opts.ratio, 2.39);
  const sw = 1600, sh = sw / ratio, cw = 190, top = 120, W = sw + cw * 2, parts = [];
  const floor = top + sh + 70, H = floor + 190;
  parts.push(R('shellDark', 0, 0, W, floor + 40, 0));
  parts.push(R('bezel', cw - 16, top - 16, sw + 32, sh + 32, 0));
  parts.push(R('screen', cw, top, sw, sh, 0));
  for (const x0 of [0, W - cw + 26]) {
    parts.push(R('shell', x0, 60, cw - 26, floor - 60, 0));
    for (let i = 0; i < 4; i++) parts.push(R('shade', x0 + 14 + i * 40, 60, 16, floor - 60, 0));
  }
  parts.push(R('shell', 0, 0, W, 78, 0));
  const sc = W / 12;
  for (let i = 0; i < 12; i++) {
    parts.push(P('shell', `M${n(i * sc)} 76H${n((i + 1) * sc)}Q${n((i + 0.5) * sc)} 150 ${n(i * sc)} 76Z`));
    parts.push(P('shade', `M${n(i * sc)} 76H${n((i + 1) * sc)}Q${n((i + 0.5) * sc)} 150 ${n(i * sc)} 76Z`));
  }
  parts.push(R('keyDark', 0, floor, W, 46, 0));
  const seats = 13, pitch = W / seats;
  for (let i = 0; i < seats - 1; i++) parts.push(R('button', pitch * (i + 0.5) + 14, floor + 34, pitch - 28, 170, [34, 34, 0, 0]));
  for (let i = 0; i < seats; i++) parts.push(R('shell', pitch * i + 10, floor + 86, pitch - 20, 110, [36, 36, 0, 0]));
  return { w: W, h: H, radius: 0, screen: { x: cw, y: top, w: sw, h: sh, r: 0 }, parts, color: 'red', mm: 14000 };
}

const lattice = (x, y, w, h, across) => {
  const out = [], t = 5;
  if (across) {
    const k = Math.max(2, Math.round(w / h));
    const s = w / k;
    for (let i = 0; i < k; i++) {
      const a = x + i * s, up = i % 2 === 0;
      out.push(P('key', `M${n(a)} ${n(up ? y + h : y)}h${t * 2}L${n(a + s)} ${n(up ? y : y + h)}h${-t * 2}Z`));
    }
  } else {
    const k = Math.max(2, Math.round(h / w));
    const s = h / k;
    for (let i = 0; i < k; i++) {
      const a = y + i * s, up = i % 2 === 0;
      out.push(P('key', `M${n(up ? x : x + w)} ${n(a)}v${t * 2}L${n(up ? x + w : x)} ${n(a + s)}v${-t * 2}Z`));
    }
  }
  return out;
};

function stageScreen(opts = {}) {
  const ratio = ratioOf(opts.ratio, 16 / 9);
  const sw = 1500, sh = sw / ratio, tw = 64, gap = 190, top = 130, parts = [];
  const sx = tw + gap, W = sx * 2 + sw, deck = top + sh + 70, H = deck + 96;
  for (const x0 of [0, W - tw]) {
    parts.push(R('shellDark', x0, 0, 10, deck, 0), R('shellDark', x0 + tw - 10, 0, 10, deck, 0));
    parts.push(...lattice(x0 + 10, 70, tw - 20, deck - 70, false));
  }
  parts.push(R('shellDark', 0, 0, W, 10, 0), R('shellDark', 0, 54, W, 10, 0));
  parts.push(...lattice(0, 10, W, 44, true));
  for (let i = 0; i < 6; i++) {
    const lx = sx + sw * (0.08 + i * 0.168);
    parts.push(R('keyDark', lx - 22, 64, 44, 40, [4, 4, 14, 14]));
    parts.push(R('led', lx - 14, 96, 28, 9, 4, { only: ['real'] }));
  }
  for (const x0 of [tw + 44, W - tw - 44 - 104]) {
    for (let i = 0; i < 6; i++) {
      parts.push(R('keyDark', x0, 96 + i * 62, 104, 56, 7));
      parts.push(R('groove', x0 + 12, 110 + i * 62, 80, 28, 5, { only: ['real'] }));
    }
  }
  parts.push(R('shell', sx - 12, top - 12, sw + 24, sh + 24, 4));
  parts.push(R('screen', sx, top, sw, sh, 0));
  parts.push(R('shellH', 0, deck, W, 30, [6, 6, 0, 0]));
  parts.push(R('shellDark', 14, deck + 30, W - 28, 66, 0));
  const outline = R('x', 0, 0, W, 64, 0).d + R('x', 0, 0, tw, deck, 0).d + R('x', W - tw, 0, tw, deck, 0).d + R('x', sx - 12, top - 12, sw + 24, sh + 24, 4).d + R('x', 0, deck, W, 96, 0).d;
  return { w: W, h: H, radius: 6, outline, ground: { cx: W / 2, cy: H, rx: W * 0.47, ry: 12 }, screen: { x: sx, y: top, w: sw, h: sh, r: 0 }, parts, color: 'graphite', mm: 9000 };
}

function tripodScreen(opts = {}) {
  const ratio = ratioOf(opts.ratio, 4 / 3);
  const sw = 1200, sh = sw / ratio, b = 26, W = sw + b * 2 + 40, cx = W / 2, parts = [];
  const top = 56, bar = top + sh + b * 2 + 30, hub = bar + 130, H = hub + 250;
  parts.push(R('shellH', cx - 11, 0, 22, hub + 60, 4));
  parts.push(P('shellDark', `M${n(cx - 16)} ${n(hub)}h32L${n(cx + 330)} ${n(H)}h-34Z`));
  parts.push(P('shellDark', `M${n(cx + 16)} ${n(hub)}h-32L${n(cx - 330)} ${n(H)}h34Z`));
  parts.push(R('shellDark', cx - 9, hub + 20, 18, H - hub - 34, 4));
  for (const fx of [cx - 326, cx + 326, cx]) parts.push(R('keyDark', fx - 26, H - 16, 52, 16, [8, 8, 2, 2]));
  parts.push(R('keyDark', cx - 30, hub - 22, 60, 50, 10));
  parts.push(R('keyDark', 20, top, sw + b * 2, sh + b * 2 + 30, 0));
  parts.push(R('screen', 20 + b, top + b, sw, sh, 0));
  parts.push(R('shellH', 0, top - 30, W, 40, 20));
  parts.push(R('shellH', 8, bar, W - 16, 24, 12));
  parts.push(R('button', cx - 46, bar + 20, 92, 20, [0, 0, 10, 10]));
  return { w: W, h: H, radius: 0, outline: R('x', 0, top - 30, W, sh + b * 2 + 90, 12).d, ground: { cx, cy: H, rx: 360, ry: 12 }, screen: { x: 20 + b, y: top + b, w: sw, h: sh, r: 0 }, parts, color: 'white', mm: 1800 };
}

function whiteboard(opts = {}) {
  const ratio = ratioOf(opts.ratio, 3 / 2);
  const sw = 1400, sh = sw / ratio, f = 24, W = sw + f * 2, pH = sh + f * 2, parts = [];
  const legH = 430, H = pH + 30 + legH;
  for (const lx of [W * 0.14, W * 0.86]) {
    parts.push(R('shellH', lx - 15, pH - 4, 30, legH + 6, 0));
    parts.push(R('shellH', lx - 130, H - 44, 260, 24, 12));
    parts.push(C('keyDark', lx - 104, H - 12, 12), C('keyDark', lx + 104, H - 12, 12));
  }
  parts.push(R('shellH', W * 0.14, pH + legH * 0.52, W * 0.72, 18, 0));
  parts.push(R('shell', 0, 0, W, pH, 16));
  parts.push(R('shellEdge', 2, 2, W - 4, pH - 4, 14, { open: true }));
  parts.push(R('screen', f, f, sw, sh, 2));
  parts.push(R('shellH', W * 0.2, pH - 2, W * 0.6, 30, [0, 0, 10, 10]));
  parts.push(R('accent', W * 0.26, pH - 14, 120, 16, 8), R('keyDark', W * 0.26 + 140, pH - 14, 120, 16, 8), R('dotG', W * 0.26 + 280, pH - 14, 120, 16, 8));
  parts.push(R('key', W * 0.62, pH - 22, 130, 26, 6));
  return { w: W, h: H, radius: 16, outline: R('x', 0, 0, W, pH, 16).d, ground: { cx: W / 2, cy: H, rx: W * 0.46, ry: 12 }, screen: { x: f, y: f, w: sw, h: sh, r: 2 }, parts, color: 'silver', mm: 1500 };
}

function tvConsole() {
  const sw = 1700, sh = sw * 9 / 16, tvW = sw + 16, tvH = sh + 24, W = 2080, ox = (W - tvW) / 2, parts = [];
  const cy = tvH + 46, ch = 380, H = cy + ch + 70;
  for (const lx of [150, W - 150 - 44]) parts.push(P('shellDark', `M${lx} ${n(cy + ch - 4)}h44l-8 74h-28Z`));
  parts.push(R('wood', 0, cy, W, ch, 16));
  const dw = (W - 60 - 3 * 14) / 4;
  for (let i = 0; i < 4; i++) {
    const dx = 30 + i * (dw + 14);
    parts.push(R('shade', dx, cy + 30, dw, ch - 60, 8));
    if (i === 1 || i === 2) for (let k = 0; k < 9; k++) parts.push(R('groove', dx + 22, cy + 58 + k * 30, dw - 44, 12, 6));
    else parts.push(R('keyDark', i === 0 ? dx + dw - 34 : dx + 16, cy + ch / 2 - 50, 16, 100, 8));
  }
  for (const fx of [ox + tvW * 0.2, ox + tvW * 0.8]) parts.push(P('keyDark', `M${n(fx - 10)} ${n(tvH - 4)}h20l44 50h-24l-30 -34l-30 34h-24Z`));
  parts.push(R('keyDark', ox, 0, tvW, tvH, 8));
  parts.push(R('bezel', ox + 3, 3, tvW - 6, tvH - 6, 6));
  parts.push(R('screen', ox + 8, 8, sw, sh, 0));
  parts.push(C('led', ox + tvW - 50, tvH - 8, 3));
  return { w: W, h: H, radius: 10, outline: R('x', ox, 0, tvW, tvH, 8).d + R('x', 0, cy, W, ch, 16).d, ground: { cx: W / 2, cy: H, rx: W * 0.46, ry: 12 }, screen: { x: ox + 8, y: 8, w: sw, h: sh, r: 0 }, parts, color: 'walnut', mm: 1500 };
}

function seatback() {
  const W = 1200, H = 1260, parts = [];
  parts.push(R('fabric', 40, 0, 1120, H, [210, 210, 0, 0]));
  parts.push(P('shade', 'M250 0H950A210 210 0 0 1 1157.2 176H42.8A210 210 0 0 1 250 0Z'));
  parts.push(R('shellLight', 320, 0, 560, 150, [0, 0, 34, 34]));
  parts.push(R('shell', 140, 214, 920, 610, 34));
  parts.push(R('shellEdge', 142, 216, 916, 606, 32, { open: true }));
  parts.push(R('bezel', 164, 238, 872, 510, 18));
  parts.push(R('screen', 200, 266, 800, 450, 6));
  for (let i = 0; i < 4; i++) parts.push(R('key', 220 + i * 62, 770, 46, 30, 8));
  parts.push(R('keyDark', 560, 772, 56, 26, 5), C('keyDark', 660, 785, 11), C('led', 980, 785, 5));
  parts.push(R('button', 540, 846, 120, 52, [10, 10, 22, 22]));
  parts.push(R('shellH', 150, 880, 900, 300, 26));
  parts.push(R('shade', 150, 1120, 900, 60, [0, 0, 26, 26]));
  parts.push(R('groove', 500, 1010, 200, 12, 6));
  parts.push(R('shade', 90, 1210, 1020, 8, 4));
  return { w: W, h: H, radius: 0, outline: R('x', 40, 0, 1120, H, [210, 210, 0, 0]).d, screen: { x: 200, y: 266, w: 800, h: 450, r: 6 }, parts, color: 'midnight', mm: 460 };
}

function hanging(opts = {}) {
  const ratio = ratioOf(opts.ratio, 16 / 9);
  const sw = 1500, sh = sw / ratio, f = 20, W = sw + f * 2, drop = 230, parts = [];
  parts.push(R('shellDark', W * 0.08, 0, W * 0.84, 28, 5));
  for (const rx of [W * 0.27, W * 0.73]) {
    parts.push(R('shellH', rx - 10, 26, 20, drop - 16, 0));
    parts.push(R('shellDark', rx - 46, 22, 92, 20, 6), R('shellDark', rx - 46, drop - 16, 92, 26, 6));
  }
  parts.push(R('shell', 0, drop, W, sh + f * 2 + 10, 12));
  parts.push(R('bezel', 5, drop + 5, W - 10, sh + f * 2, 8));
  parts.push(R('screen', f, drop + f, sw, sh, 0));
  parts.push(C('led', W - 44, drop + sh + f * 2 - 6, 3.2));
  const H = drop + sh + f * 2 + 10;
  return { w: W, h: H, radius: 12, outline: R('x', 0, drop, W, sh + f * 2 + 10, 12).d, screen: { x: f, y: drop + f, w: sw, h: sh, r: 0 }, parts, color: 'black', mm: 1300 };
}

export const displays = [
  def('monitor', 'Monitor', {}, { tags: ['desktop', 'thin bezel'], note: 'A plain desktop monitor on a centre stand.' }),
  def('monitor-wide', 'Monitor Wide', { sw: 2000, ratio: 21 / 9, mm: 820 }, { tags: ['ultrawide', '21:9'] }),
  def('monitor-tall', 'Monitor Tall', { sw: 900, ratio: 9 / 16, mm: 340 }, { tags: ['portrait', 'vertical', 'code'] }),
  def('monitor-studio', 'Monitor Studio', { side: 28, top: 28, bottom: 28, band: 5, r: 24, stand: 'studio', color: 'silver', cam: true }, { tags: ['aluminium', 'even bezel'] }),
  def('monitor-office', 'Monitor Office', { sw: 1500, ratio: 16 / 10, side: 30, top: 30, bottom: 52, band: 4, r: 8, led: true, extra: officeButtons, color: 'black' }, { tags: ['thick bezel', 'older'] }),
  def('all-in-one', 'All in One', { sw: 1500, side: 26, top: 26, bottom: 26, band: 4, r: 24, chin: 150, stand: 'aio', color: 'sky', cam: true }, { tags: ['desktop', 'chin', 'colourful'], colors: ['sky', 'sage', 'rose', 'yellow', 'orange', 'lilac', 'silver'] }),
  def('tv', 'Television', { sw: 1900, side: 5, top: 5, bottom: 10, band: 2, r: 6, stand: 'feet', color: 'black', mm: 1230 }, { tags: ['tv', 'living room'] }),
  def('tv-wall', 'Television Wall', { sw: 1900, side: 6, top: 6, bottom: 14, band: 2, r: 5, stand: 'none', led: true, color: 'black', mm: 1230 }, { tags: ['tv', 'mounted'] }),
  { id: 'tv-retro', name: 'Television Retro', family: 'display', colors: ['walnut', 'oak', 'graphite', 'red', 'teal'], tags: ['wood', 'dials', 'retro'], make: tvRetro },
  { id: 'crt', name: 'CRT Monitor', family: 'display', colors: ['beige', 'graphite', 'white', 'sky'], tags: ['retro', 'tube'], make: crt },
  def('kiosk', 'Kiosk', { sw: 640, ratio: 9 / 16, side: 26, top: 26, bottom: 26, band: 4, r: 18, chin: 110, stand: 'pole', color: 'graphite', mm: 600 }, { tags: ['portrait', 'totem', 'retail'] }),
  { id: 'projector', name: 'Projector Screen', family: 'display', flexible: true, colors: ['white', 'graphite', 'black'], tags: ['presentation', 'slides'], make: projector },
  { id: 'billboard', name: 'Billboard', family: 'display', flexible: true, colors: ['graphite', 'black', 'white', 'forest'], tags: ['outdoor', 'ad'], make: billboard },
  { id: 'monitor-curved', name: 'Monitor Curved', family: 'display', colors: ['black', 'graphite', 'white', 'midnight'], tags: ['ultrawide', 'gaming', 'curve'], note: 'The top and bottom edges bow in, the way a curved panel looks from the front.', make: curved },
  def('monitor-arm', 'Monitor Arm', { sw: 1600, side: 9, top: 9, bottom: 9, band: 3, r: 8, stand: 'arm', color: 'black' }, { tags: ['desk mount', 'clamp', 'even bezel'], note: 'A monitor on a pole that clamps to the desk.' }),
  { id: 'computer-classic', name: 'Classic Computer', family: 'display', colors: ['beige', 'white', 'graphite', 'sky', 'sage'], tags: ['retro', 'compact', 'all in one', 'floppy'], note: 'A small upright computer with a built in screen and a disk slot.', make: classicComputer },
  { id: 'arcade', name: 'Arcade Cabinet', family: 'display', colors: ['midnight', 'black', 'red', 'blue', 'purple', 'yellow'], tags: ['gaming', 'retro', 'joystick'], note: 'Set accent to recolour the marquee and the buttons.', make: arcade },
  { id: 'cash-machine', name: 'Cash Machine', family: 'display', colors: ['silver', 'graphite', 'blue', 'forest', 'white'], tags: ['bank', 'keypad', 'kiosk'], make: cashMachine },
  { id: 'point-of-sale', name: 'Point of Sale', family: 'display', colors: ['white', 'graphite', 'black', 'silver'], tags: ['till', 'shop', 'receipt', 'retail'], note: 'A till screen on a base with a receipt printer and a cash drawer.', make: pointOfSale },
  { id: 'signage-totem', name: 'Signage Totem', family: 'display', colors: ['graphite', 'black', 'white', 'silver', 'red'], tags: ['portrait', 'retail', 'wayfinding'], make: totem },
  { id: 'bus-shelter', name: 'Bus Shelter', family: 'display', colors: ['graphite', 'black', 'silver', 'forest', 'white'], tags: ['outdoor', 'ad', 'street', 'poster'], note: 'A street poster panel at the end of a glass shelter with a bench.', make: busShelter },
  { id: 'cinema', name: 'Cinema Screen', family: 'display', flexible: true, colors: ['red', 'purple', 'midnight', 'forest', 'graphite'], tags: ['movie', 'curtains', 'theatre', 'trailer'], note: 'The colour paints the curtains and the seats.', make: cinema },
  { id: 'stage-screen', name: 'Stage Screen', family: 'display', flexible: true, colors: ['graphite', 'black', 'silver'], tags: ['concert', 'festival', 'keynote', 'truss'], note: 'A big screen under a lighting truss with speaker stacks on both sides.', make: stageScreen },
  { id: 'projector-tripod', name: 'Tripod Screen', family: 'display', flexible: true, colors: ['white', 'graphite', 'black'], tags: ['presentation', 'portable', 'slides'], make: tripodScreen },
  { id: 'whiteboard', name: 'Whiteboard', family: 'display', flexible: true, colors: ['silver', 'white', 'graphite', 'black'], tags: ['office', 'classroom', 'wheels', 'sketch'], note: 'A rolling board with a marker tray. It suits diagrams and sketches.', make: whiteboard },
  { id: 'tv-console', name: 'Television Console', family: 'display', colors: ['walnut', 'oak', 'white', 'graphite', 'black'], tags: ['tv', 'living room', 'furniture'], note: 'The colour paints the cabinet under the television.', make: tvConsole },
  def('tv-soundbar', 'Television Soundbar', { sw: 1900, side: 5, top: 5, bottom: 8, band: 2, r: 5, stand: 'none', color: 'black', mm: 1230, extra: soundbar }, { tags: ['tv', 'mounted', 'speaker'], make: () => { const s = display({ sw: 1900, side: 5, top: 5, bottom: 8, band: 2, r: 5, stand: 'none', color: 'black', mm: 1230, extra: soundbar }); s.h += 138; return s; } }),
  def('tv-cart', 'Television Cart', { sw: 1700, side: 12, top: 12, bottom: 16, band: 3, r: 8, stand: 'cart', color: 'black', mm: 1400 }, { tags: ['meeting room', 'classroom', 'wheels'], note: 'A large screen on a rolling stand with a shelf.' }),
  { id: 'seatback', name: 'Seatback Screen', family: 'display', colors: ['midnight', 'graphite', 'blue', 'red', 'sand'], tags: ['airplane', 'travel', 'in flight'], make: seatback },
  { id: 'hanging-display', name: 'Hanging Display', family: 'display', flexible: true, colors: ['black', 'graphite', 'white', 'silver'], tags: ['menu board', 'airport', 'ceiling', 'signage'], make: hanging },
  def('video-wall', 'Video Wall', { sw: 1800, side: 6, top: 6, bottom: 6, band: 2, r: 4, stand: 'none', color: 'black', mm: 3600, extra: videoSeams }, { tags: ['grid', 'control room', 'lobby'], note: 'Nine panels with thin seams drawn over the picture.' }),
];
