// Players, posts, stories, calls and cards: the frames a picture wears on a feed or in a deck.
import { R, C, P, T, rr } from '../shapes.js';
import { ratioOf } from '../ratio.js';
import {
  fit, back, forward, cross, play, pause, skip, heart, bubble, send, bookmark, repost, volume, expand,
  mic, camera, share, star, bar, callout,
} from './chrome.js';

const COLORS = ['white', 'graphite', 'sky', 'sage', 'rose', 'lilac', 'yellow', 'sand'];
const W = 1280;
const OVER = { over: true };

// A card body with a hairline. The body is the lighter chrome tone and the details use the darker one.
const card = (w, h, r, screen, parts, extra = {}) => ({
  w, h, radius: r, screen, tintable: true, glare: false, mm: 160,
  parts: [R('chromeAlt', 0, 0, w, h, r), ...parts, R('hair', 0, 0, w, h, r, OVER)],
  ...extra,
});

// A picture with nothing behind it. Everything else floats above or sits beside it.
const bare = (w, h, r, screen, parts, extra = {}) => ({
  w, h, radius: r, screen, glare: false, mm: 160,
  outline: rr(screen.x, screen.y, screen.w, screen.h, screen.r),
  parts: [R('screen', screen.x, screen.y, screen.w, screen.h, screen.r), ...parts, R('hair', screen.x, screen.y, screen.w, screen.h, screen.r, OVER)],
  ...extra,
});

const pill = (x, y, w, h, o = 0.94) => R('chromeAlt', x, y, w, h, h / 2, { over: true, o });
const disc = (x, y, r, o = 0.94) => C('chromeAlt', x, y, r, { over: true, o });

function videoPlayer(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 9), foot = 68, r = 18, cy = ch + foot / 2 + 3;
  const done = W * 0.34;
  return card(W, ch + foot, r, { x: 0, y: 0, w: W, h: ch, r: [r, r, 0, 0] }, [
    R('screen', 0, 0, W, ch, [r, r, 0, 0]),
    R('chrome', 0, ch, W, 6, 0), R('accent', 0, ch, done, 6, 0), C('accent', done, ch + 3, 9),
    play(36, cy, 10), skip(80, cy, 8), volume(126, cy, 9),
    T('text', 158, cy + 6, '1:24 / 4:10', { size: 16, mono: true }),
    R('icon', W - 124, cy - 10, 30, 20, 4), T('text', W - 109, cy + 5, 'CC', { size: 11, anchor: 'middle', weight: 700 }),
    expand(W - 44, cy, 9),
  ]);
}

function videoOverlay(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 9), r = 22, by = ch - 92, cy = by + 30;
  const x0 = 250, x1 = W - 190, done = x0 + (x1 - x0) * 0.4;
  return bare(W, ch, r, { x: 0, y: 0, w: W, h: ch, r }, [
    disc(W / 2, ch / 2 - 20, 52, 0.9), play(W / 2 + 3, ch / 2 - 20, 20, OVER),
    pill(32, by, W - 64, 60),
    play(70, cy, 10, OVER), skip(114, cy, 8, 1, OVER),
    T('text', 150, cy + 6, '1:24', { size: 16, mono: true, over: true }),
    R('chrome', x0, cy - 3, x1 - x0, 6, 3, OVER), R('accent', x0, cy - 3, done - x0, 6, 3, OVER), C('accent', done, cy, 9, OVER),
    T('text', x1 + 22, cy + 6, '4:10', { size: 16, mono: true, over: true }),
    volume(W - 116, cy, 9, OVER), expand(W - 68, cy, 9, OVER),
  ]);
}

function watchPage(o = {}) {
  const m = 22, ch = W / ratioOf(o.ratio, 16 / 9), w = W + m * 2, y = m + ch;
  return card(w, y + 176, 26, { x: m, y: m, w: W, h: ch, r: 14 }, [
    R('screen', m, m, W, ch, 14),
    T('textStrong', m + 6, y + 54, fit(o.title ?? 'A video title that fits on one line', W * 0.8, 30), { size: 30, weight: 700 }),
    C('chrome', m + 34, y + 116, 30),
    T('textStrong', m + 82, y + 110, fit(o.caption ?? 'Channel name', 300, 20), { size: 20, weight: 600 }),
    T('text', m + 82, y + 136, '24K followers', { size: 16 }),
    R('accent', m + 330, y + 92, 132, 48, 24), T('textStrong', m + 396, y + 123, 'Follow', { size: 18, anchor: 'middle', weight: 600 }),
    R('chrome', w - m - 330, y + 92, 150, 48, 24), heart(w - m - 290, y + 116, 10), T('text', w - m - 262, y + 123, '1.2K', { size: 18 }),
    R('chrome', w - m - 164, y + 92, 164, 48, 24), share(w - m - 126, y + 117, 9), T('text', w - m - 100, y + 123, 'Share', { size: 18 }),
  ], { mm: 330 });
}

function story(o = {}) {
  const w = 720, ch = w / ratioOf(o.ratio, 9 / 16), r = 46, gap = 8, sw = (w - 56 - gap * 4) / 5;
  const name = fit(o.title ?? 'yourname', 230, 20);
  const nw = name.length * 11.5 + 44;
  const parts = [];
  for (let i = 0; i < 5; i++) parts.push(R('chromeAlt', 28 + i * (sw + gap), 26, sw, 7, 3.5, { over: true, o: i < 2 ? 1 : 0.5 }));
  parts.push(disc(68, 88, 30, 1), C('accent', 68, 88, 24, OVER));
  parts.push(pill(110, 68, nw, 40), T('textStrong', 132, 95, name, { size: 20, weight: 600, over: true }));
  parts.push(disc(w - 62, 88, 24), cross(w - 62, 88, 7));
  parts[parts.length - 1].over = true;
  const by = ch - 96;
  parts.push(pill(28, by, w - 212, 62), T('text', 60, by + 38, 'Send message', { size: 20, over: true }));
  parts.push(disc(w - 136, by + 31, 31), heart(w - 136, by + 32, 11, OVER));
  parts.push(disc(w - 60, by + 31, 31), send(w - 62, by + 32, 11, OVER));
  return bare(w, ch, r, { x: 0, y: 0, w, h: ch, r }, parts, { mm: 70 });
}

function shortVideo(o = {}) {
  const w = 720, ch = w / ratioOf(o.ratio, 9 / 16), r = 38, cx = w - 66;
  const name = fit(o.title ?? 'yourname', 230, 20);
  const parts = [];
  const glyphs = [heart, bubble, send, bookmark];
  glyphs.forEach((g, i) => {
    const y = ch - 520 + i * 104;
    parts.push(disc(cx, y, 34), g(cx, y + 1, 12, OVER));
  });
  parts.push(disc(cx, ch - 92, 34, 1), C('accent', cx, ch - 92, 26, OVER), C('chromeAlt', cx, ch - 92, 8, OVER));
  parts.push(disc(58, ch - 150, 28, 1), C('accent', 58, ch - 150, 22, OVER));
  parts.push(pill(98, ch - 170, name.length * 11.5 + 44, 40), T('textStrong', 120, ch - 143, name, { size: 20, weight: 600, over: true }));
  parts.push(R('chromeAlt', 30, ch - 100, 430, 14, 7, { over: true, o: 0.85 }), R('chromeAlt', 30, ch - 70, 290, 14, 7, { over: true, o: 0.6 }));
  parts.push(R('chromeAlt', 0, ch - 8, w, 8, 0, { over: true, o: 0.4 }), R('accent', 0, ch - 8, w * 0.46, 8, 0, OVER));
  return bare(w, ch, r, { x: 0, y: 0, w, h: ch, r }, parts, { mm: 70, clipBottom: true });
}

function post(o = {}) {
  const w = 1000, m = 38, sw = w - m * 2, sh = sw / ratioOf(o.ratio, 16 / 9);
  const top = o.caption ? 176 : 126, y = top + sh, xs = [0.08, 0.34, 0.6, 0.86].map((k) => m + sw * k);
  const parts = [
    C('chrome', m + 34, m + 34, 34),
    T('textStrong', m + 86, m + 30, fit(o.title ?? 'Your name', 500, 24), { size: 24, weight: 700 }),
    T('text', m + 86, m + 60, '@handle · 2h', { size: 20 }),
    C('inkFill', w - m - 40, m + 34, 3, { o: 0.5 }), C('inkFill', w - m - 26, m + 34, 3, { o: 0.5 }), C('inkFill', w - m - 12, m + 34, 3, { o: 0.5 }),
  ];
  if (o.caption) parts.push(T('textStrong', m, 148, fit(o.caption, sw, 24), { size: 24, weight: 400 }));
  parts.push(R('chrome', m, top, sw, sh, 24));
  const counts = ['12', '48', '310', ''];
  [bubble, repost, heart, share].forEach((g, i) => {
    parts.push(g(xs[i], y + 46, 11));
    if (counts[i]) parts.push(T('text', xs[i] + 22, y + 53, counts[i], { size: 18 }));
  });
  return card(w, y + 92, 30, { x: m, y: top, w: sw, h: sh, r: 24 }, parts, { mm: 200 });
}

function photoPost(o = {}) {
  const w = 900, head = 96, sh = w / ratioOf(o.ratio, 1), y = head + sh;
  return card(w, y + 176, 26, { x: 0, y: head, w, h: sh, r: 0 }, [
    C('accent', 58, head / 2, 31), C('chromeAlt', 58, head / 2, 27), C('chrome', 58, head / 2, 23),
    T('textStrong', 106, head / 2 + 8, fit(o.title ?? 'yourname', 500, 23), { size: 23, weight: 700 }),
    C('inkFill', w - 62, head / 2, 3, { o: 0.5 }), C('inkFill', w - 48, head / 2, 3, { o: 0.5 }), C('inkFill', w - 34, head / 2, 3, { o: 0.5 }),
    R('chrome', 0, head, w, sh, 0),
    heart(46, y + 46, 13), bubble(102, y + 45, 13), send(158, y + 44, 13), bookmark(w - 44, y + 45, 13),
    T('textStrong', 30, y + 104, '128 likes', { size: 21, weight: 700 }),
    T('textStrong', 30, y + 140, fit(o.caption ?? 'A short caption goes here.', w - 60, 21), { size: 21, weight: 400 }),
  ], { mm: 180 });
}

function linkCard(o = {}) {
  const w = 1000, sh = w / ratioOf(o.ratio, 1.91), r = 24;
  return card(w, sh + 178, r, { x: 0, y: 0, w, h: sh, r: [r, r, 0, 0] }, [
    R('chrome', 0, 0, w, sh, [r, r, 0, 0]),
    P('hair', `M0 ${sh}H${w}`, { open: true }),
    T('text', 38, sh + 50, fit(String(o.url ?? 'example.com').toUpperCase(), 600, 17), { size: 17, weight: 600 }),
    T('textStrong', 38, sh + 94, fit(o.title ?? 'A clear page title', w - 76, 30), { size: 30, weight: 700 }),
    T('text', 38, sh + 136, fit(o.caption ?? 'One line that says what the page is about.', w - 76, 21), { size: 21 }),
  ], { mm: 200 });
}

function chatBubble(o = {}, sent = false) {
  const tail = 22, m = 14, bw = 760, sw = bw - m * 2, sh = sw / ratioOf(o.ratio, 4 / 3), foot = 52, r = 44;
  const bx = sent ? 0 : tail, bh = m + sh + foot, w = bw + tail, h = bh;
  const arc = (ex, ey) => `A${r} ${r} 0 0 1 ${ex} ${ey}`;
  // The bubble and its tail are one outline, so the line finish draws no seam between them.
  const d = sent
    ? `M${r} 0H${bw - r}${arc(bw, r)}V${bh - 46}C${bw} ${bh - 18} ${bw + 8} ${bh - 5} ${w} ${bh}H${r}${arc(0, bh - r)}V${r}${arc(r, 0)}Z`
    : `M${bx + r} 0H${bx + bw - r}${arc(bx + bw, r)}V${bh - r}${arc(bx + bw - r, bh)}H0C${bx - 8} ${bh - 5} ${bx} ${bh - 18} ${bx} ${bh - 46}V${r}${arc(bx + r, 0)}Z`;
  const body = sent ? 'accent' : 'chrome';
  return {
    w, h, radius: r, glare: false, mm: 70, tintable: true,
    outline: d,
    screen: { x: bx + m, y: m, w: sw, h: sh, r: r - m },
    parts: [
      P(body, d),
      R('chromeAlt', bx + m, m, sw, sh, r - m),
      T('text', bx + bw - 34, bh - 19, sent ? 'Delivered · 9:41' : '9:41', { size: 19, anchor: 'end' }),
      ...(o.caption ? [T('textStrong', bx + 34, bh - 19, fit(o.caption, sw - 220, 20), { size: 20, weight: 400 })] : []),
    ],
  };
}

function notification(o = {}) {
  const w = 1000, h = 196, r = 46, t = 132, tx = w - 32 - t;
  return card(w, h, r, { x: tx, y: 32, w: t, h: t, r: 26 }, [
    R('accent', 34, 52, 92, 92, 24), C('chromeAlt', 80, 98, 22), C('accent', 88, 90, 22),
    T('textStrong', 150, 82, fit(o.title ?? 'Lunetta', tx - 280, 26), { size: 26, weight: 700 }),
    T('text', tx - 26, 82, 'now', { size: 20, anchor: 'end' }),
    T('text', 150, 122, fit(o.caption ?? 'Your frame is ready to share.', tx - 180, 23), { size: 23 }),
    R('chrome', tx, 32, t, t, 26),
  ], { mm: 80 });
}

function widget(o = {}, wide = false) {
  const tw = wide ? 1020 : 480, th = 480, r = 104;
  return {
    w: tw, h: th + 78, radius: r, glare: false, mm: wide ? 150 : 72, tintable: true,
    outline: rr(0, 0, tw, th, r),
    screen: { x: 0, y: 0, w: tw, h: th, r },
    parts: [
      R('chrome', 0, 0, tw, th, r), R('hair', 0, 0, tw, th, r, OVER),
      T('text', tw / 2, th + 56, fit(o.title ?? 'Lunetta', tw - 40, 32), { size: 32, anchor: 'middle' }),
    ],
  };
}

function podcast(o = {}) {
  const w = 1100, h = 300, m = 28, c = h - m * 2, x0 = m + c + 36;
  const parts = [
    R('chrome', m, m, c, c, 24),
    T('textStrong', x0, 86, fit(o.title ?? 'Episode title', w - x0 - 40, 32), { size: 32, weight: 700 }),
    T('text', x0, 126, fit(o.caption ?? 'Show name', w - x0 - 40, 22), { size: 22 }),
    C('accent', x0 + 38, 214, 38), play(x0 + 41, 214, 13),
  ];
  const wx = x0 + 104, count = Math.floor((w - 40 - wx) / 14);
  for (let i = 0; i < count; i++) {
    const bh = 14 + 54 * Math.abs(Math.sin(i * 1.7) * 0.6 + Math.sin(i * 0.45) * 0.4);
    parts.push(R(i < count * 0.38 ? 'accent' : 'chrome', wx + i * 14, 214 - bh / 2, 7, bh, 3.5));
  }
  return card(w, h, 34, { x: m, y: m, w: c, h: c, r: 24 }, parts, { mm: 120 });
}

function nowPlaying(o = {}) {
  const w = 720, m = 46, c = w - m * 2, y = m + c, sy = y + 152, done = m + c * 0.38, cy = sy + 122;
  return card(w, cy + 86, 44, { x: m, y: m, w: c, h: c, r: 30 }, [
    R('chrome', m, m, c, c, 30),
    T('textStrong', m, y + 66, fit(o.title ?? 'Song title', c - 80, 36), { size: 36, weight: 700 }),
    T('text', m, y + 106, fit(o.caption ?? 'Artist name', c - 80, 25), { size: 25 }),
    heart(w - m - 18, y + 74, 14),
    R('chrome', m, sy - 4, c, 8, 4), R('accent', m, sy - 4, done - m, 8, 4), C('accent', done, sy, 12),
    T('text', m, sy + 38, '1:24', { size: 18, mono: true }), T('text', w - m, sy + 38, '3:42', { size: 18, mono: true, anchor: 'end' }),
    skip(w / 2 - 140, cy, 17, -1), C('accent', w / 2, cy, 48), pause(w / 2, cy, 17), skip(w / 2 + 140, cy, 17, 1),
  ], { mm: 90 });
}

function callBar(parts, cx, cy) {
  const glyphs = [mic, camera, expand, bubble];
  glyphs.forEach((g, i) => {
    const x = cx - 232 + i * 84;
    parts.push(C('chrome', x, cy, 32), g(x, cy, 11));
  });
  parts.push(R('dotR', cx + 110, cy - 32, 122, 64, 32), cross(cx + 171, cy, 9));
}

function videoCall(o = {}) {
  const m = 16, ch = W / ratioOf(o.ratio, 16 / 9), w = W + m * 2, y = m + ch;
  const name = fit(o.title ?? 'You', 300, 21), nw = name.length * 12 + 92;
  const parts = [
    R('screen', m, m, W, ch, 18),
    pill(m + 22, y - 72, nw, 50), mic(m + 52, y - 47, 11, OVER), T('textStrong', m + 78, y - 39, name, { size: 21, weight: 600, over: true }),
  ];
  callBar(parts, w / 2, y + 56);
  return card(w, y + 112, 30, { x: m, y: m, w: W, h: ch, r: 18 }, parts, { mm: 330 });
}

function screenShare(o = {}) {
  const m = 16, top = 60, col = 258, ch = W / ratioOf(o.ratio, 16 / 10), w = m + W + col + m, y = top + ch;
  const parts = [
    T('textStrong', m + 8, 39, fit(o.title ?? 'Weekly review', 500, 21), { size: 21, weight: 600 }),
    R('accent', w - m - 156, 14, 156, 34, 17), T('textStrong', w - m - 78, 37, 'Presenting', { size: 16, anchor: 'middle', weight: 600 }),
    R('screen', m, top, W, ch, 14),
  ];
  const th = Math.min(160, (ch - 28) / 3), tx = m + W + 14, tw = col - 14;
  for (let i = 0; i < 3; i++) {
    const ty = top + i * (th + 14);
    parts.push(R('chrome', tx, ty, tw, th, 14), C('chromeAlt', tx + tw / 2, ty + th / 2 - 8, th * 0.2), bar(tx + tw / 2 - 34, ty + th - 22, 68));
  }
  callBar(parts, w / 2, y + 56);
  return card(w, y + 112, 30, { x: m, y: top, w: W, h: ch, r: 14 }, parts, { mm: 360 });
}

function deck(o = {}) {
  const top = 58, col = 196, m = 18, ch = W / ratioOf(o.ratio, 16 / 9), w = col + W + m, h = top + ch + m;
  const parts = [
    R('chrome', 0, 0, w, top, [22, 22, 0, 0]),
    T('textStrong', 26, 37, fit(o.title ?? 'Untitled deck', 500, 19), { size: 19, weight: 600 }),
    T('text', w / 2, 37, 'Slide 1 of 12', { size: 17, anchor: 'middle' }),
    R('accent', w - 150, 12, 124, 34, 17), play(w - 122, 29, 7), T('textStrong', w - 76, 35, 'Present', { size: 16, anchor: 'middle', weight: 600 }),
    P('hair', `M0 ${top}H${w}`, { open: true }),
    R('chrome', col, top, W, ch, 0),
  ];
  const tw = col - 62, th = tw * 9 / 16;
  for (let i = 0; top + 22 + i * (th + 20) + th < h - 8 && i < 8; i++) {
    const ty = top + 22 + i * (th + 20);
    if (i === 0) parts.push(R('accent', 40, ty - 4, tw + 8, th + 8, 10));
    parts.push(R(i === 0 ? 'chromeAlt' : 'chrome', 44, ty, tw, th, 7), T('text', 28, ty + th / 2 + 6, String(i + 1), { size: 15, anchor: 'middle' }));
  }
  return card(w, h, 22, { x: col, y: top, w: W, h: ch, r: 0 }, [...parts, R('hair', col, top, W, ch, 0, OVER)], { mm: 340 });
}

function storeShot(o = {}) {
  const w = 800, b = 16, pw = 540, sw = pw - b * 2, sh = sw / ratioOf(o.ratio, 9 / 19.5), px = (w - pw) / 2, py = 250, ph = sh + b * 2;
  return {
    w, h: py + ph + 76, radius: 40, tintable: true, tint: 'sky', glare: false, mm: 110,
    screen: { x: px + b, y: py + b, w: sw, h: sh, r: 54 },
    parts: [
      R('chrome', 0, 0, w, py + ph + 76, 40),
      T('textStrong', w / 2, 122, fit(o.caption ?? 'Say it in one line', w - 80, 56), { size: 56, anchor: 'middle', weight: 800 }),
      T('text', w / 2, 178, fit(o.title ?? 'Then add one detail under it.', w - 120, 26), { size: 26, anchor: 'middle' }),
      R('keyDark', px, py, pw, ph, 70), R('screen', px + b, py + b, sw, sh, 54),
      R('cutout', w / 2 - 62, py + b + 18, 124, 34, 17, OVER),
    ],
  };
}

function reviewCard(o = {}) {
  const w = 1000, sh = w / ratioOf(o.ratio, 16 / 10), r = 28, y = sh;
  const parts = [R('chrome', 0, 0, w, sh, [r, r, 0, 0]), P('hair', `M0 ${sh}H${w}`, { open: true })];
  for (let i = 0; i < 5; i++) parts.push(star(54 + i * 44, y + 56, 18));
  parts.push(T('text', 54 + 5 * 44 + 6, y + 64, '5.0', { size: 22, weight: 600 }));
  parts.push(T('textStrong', 38, y + 124, fit(o.title ?? 'Worth every minute', w - 76, 30), { size: 30, weight: 700 }));
  parts.push(T('text', 38, y + 166, fit(o.caption ?? 'A sentence from a happy customer goes here.', w - 76, 21), { size: 21 }));
  parts.push(C('chrome', 62, y + 226, 24), T('textStrong', 100, y + 233, 'Customer name', { size: 19, weight: 600 }));
  return card(w, y + 276, r, { x: 0, y: 0, w, h: sh, r: [r, r, 0, 0] }, parts, { mm: 200 });
}

function mapCallout(o = {}) {
  const w = 640, m = 14, sw = w - m * 2, sh = sw / ratioOf(o.ratio, 3 / 2), bh = m + sh + 104, r = 32, th = 30;
  const d = callout(w, bh, r, w / 2, 28, th);
  return {
    w, h: bh + th + 44, radius: r, tintable: true, glare: false, mm: 60, outline: d,
    screen: { x: m, y: m, w: sw, h: sh, r: r - m },
    parts: [
      P('chromeAlt', d), R('chrome', m, m, sw, sh, r - m),
      T('textStrong', m + 14, m + sh + 46, fit(o.title ?? 'Meeting point', sw - 28, 28), { size: 28, weight: 700 }),
      T('text', m + 14, m + sh + 80, fit(o.caption ?? 'Five minutes from here', sw - 28, 20), { size: 20 }),
      P('hair', d, OVER),
      C('accent', w / 2, bh + th + 22, 18), C('chromeAlt', w / 2, bh + th + 22, 7),
    ],
  };
}

function pip(o = {}) {
  const w = 720, ch = w / ratioOf(o.ratio, 16 / 9), r = 26;
  const c = [disc(46, 46, 26), cross(46, 46, 8), disc(w - 46, 46, 26), expand(w - 46, 46, 9, OVER)];
  c[1].over = true;
  return bare(w, ch, r, { x: 0, y: 0, w, h: ch, r }, [
    ...c,
    pill(w / 2 - 118, ch - 92, 236, 60),
    skip(w / 2 - 70, ch - 62, 10, -1, OVER), pause(w / 2, ch - 62, 12, OVER), skip(w / 2 + 70, ch - 62, 10, 1, OVER),
    R('chromeAlt', 26, ch - 16, w - 52, 5, 2.5, { over: true, o: 0.5 }), R('accent', 26, ch - 16, (w - 52) * 0.55, 5, 2.5, OVER),
  ], { mm: 80 });
}

function thumbnail(o = {}) {
  const w = 800, sh = w / ratioOf(o.ratio, 16 / 9), r = 24;
  return bare(w, sh + 128, r, { x: 0, y: 0, w, h: sh, r }, [
    R('chromeAlt', w - 116, sh - 58, 94, 40, 10, { over: true, o: 0.95 }),
    T('textStrong', w - 69, sh - 31, '12:48', { size: 19, anchor: 'middle', mono: true, weight: 600, over: true }),
    C('accent', 36, sh + 60, 30),
    T('textStrong', 84, sh + 56, fit(o.title ?? 'A video title that fits', w - 150, 26), { size: 26, weight: 700 }),
    T('text', 84, sh + 92, fit(o.caption ?? 'Channel name · 12K views', w - 150, 20), { size: 20 }),
    C('inkFill', w - 16, sh + 40, 3, { o: 0.5 }), C('inkFill', w - 16, sh + 54, 3, { o: 0.5 }), C('inkFill', w - 16, sh + 68, 3, { o: 0.5 }),
  ], { mm: 120 });
}

function lowerThird(o = {}) {
  const ch = W / ratioOf(o.ratio, 16 / 9), r = 12, y = ch - 176;
  const name = fit(o.title ?? 'Your Name', 620, 42), nw = Math.max(380, name.length * 24 + 80);
  const role = fit(o.caption ?? 'Role or topic', 620, 25), rw = Math.max(260, role.length * 14 + 72);
  return bare(W, ch, r, { x: 0, y: 0, w: W, h: ch, r }, [
    R('chromeAlt', 46, 40, 124, 50, 9, OVER), C('dotR', 74, 65, 9, OVER), T('textStrong', 94, 73, 'LIVE', { size: 22, weight: 700, over: true }),
    R('accent', 64, y - 20, 16, 144, 0, OVER),
    R('chromeAlt', 80, y - 20, nw, 88, 0, OVER), T('textStrong', 110, y + 39, name, { size: 42, weight: 700, over: true }),
    R('chrome', 80, y + 68, rw, 56, 0, OVER), T('text', 110, y + 105, role, { size: 25, over: true }),
  ], { mm: 330 });
}

function carousel(o = {}) {
  const w = 1000, sh = w / ratioOf(o.ratio, 4 / 3), r = 28, cy = sh / 2;
  const parts = [disc(52, cy, 30), back(50, cy, 9), disc(w - 52, cy, 30), forward(w - 50, cy, 9)];
  parts[1].over = true; parts[3].over = true; parts[3].o = 1;
  let x = w / 2 - 62;
  for (let i = 0; i < 5; i++) {
    const dw = i === 1 ? 36 : 12;
    parts.push(R(i === 1 ? 'accent' : 'chrome', x, sh + 28, dw, 12, 6));
    x += dw + 12;
  }
  return bare(w, sh + 60, r, { x: 0, y: 0, w, h: sh, r }, parts, { mm: 200 });
}

function compare(o = {}) {
  const w = 1200, sh = w / ratioOf(o.ratio, 16 / 10), r = 26, cx = w / 2, cy = sh / 2;
  const parts = [
    R('chromeAlt', cx - 3, 0, 6, sh, 0, OVER),
    disc(cx, cy, 36, 1), back(cx - 10, cy, 9), forward(cx + 10, cy, 9),
    pill(28, 28, 132, 46), T('textStrong', 94, 59, 'Before', { size: 20, anchor: 'middle', weight: 600, over: true }),
    pill(w - 160, 28, 132, 46), T('textStrong', w - 94, 59, 'After', { size: 20, anchor: 'middle', weight: 600, over: true }),
  ];
  parts[2].over = true; parts[3].over = true; parts[3].o = 1;
  return bare(w, sh, r, { x: 0, y: 0, w, h: sh, r }, parts, { mm: 300 });
}

const def = (id, name, make, tags, note = '', extra = {}) => ({ id, name, family: 'media', flexible: true, colors: COLORS, tags, note, make, ...extra });
const plain = { colors: [] };

export const media = [
  def('video-player', 'Video Player', videoPlayer, ['controls', 'scrubber', 'video'], 'The control bar sits under the picture, so nothing covers it.'),
  def('video-overlay', 'Video Overlay', videoOverlay, ['controls', 'floating bar', 'video'], 'The controls float over the bottom of the picture.', plain),
  def('watch-page', 'Watch Page', watchPage, ['video', 'title', 'channel'], 'Set title for the video name and caption for the channel.'),
  def('story', 'Story', story, ['vertical', 'progress bars', 'social'], 'Set title to change the name next to the avatar.', plain),
  def('short-video', 'Short Video', shortVideo, ['vertical', 'reel', 'actions'], '', plain),
  def('post', 'Post', post, ['social', 'feed', 'card'], 'Set title for the name and caption for a line of text above the picture.'),
  def('photo-post', 'Photo Post', photoPost, ['social', 'square', 'feed'], 'Set title for the name and caption for the line under the picture.'),
  def('link-card', 'Link Preview', linkCard, ['share card', 'unfurl', 'title'], 'Set url, title and caption to fill in the three lines.'),
  def('chat-bubble', 'Chat Bubble', (o) => chatBubble(o), ['message', 'received', 'tail']),
  def('chat-bubble-sent', 'Chat Bubble Sent', (o) => chatBubble(o, true), ['message', 'sent', 'tail'], 'Set accent to change the bubble colour.', plain),
  def('notification', 'Notification', notification, ['banner', 'alert', 'thumbnail'], 'Set title and caption to write the two lines.', { flexible: false }),
  def('widget', 'Widget', (o) => widget(o), ['home screen', 'square', 'tile'], 'Set title to change the label under the tile.', { flexible: false }),
  def('widget-wide', 'Widget Wide', (o) => widget(o, true), ['home screen', 'wide', 'tile'], '', { flexible: false }),
  def('podcast', 'Podcast Card', podcast, ['audio', 'waveform', 'cover'], 'The cover is square. Set title and caption for the two lines.', { flexible: false }),
  def('now-playing', 'Now Playing', nowPlaying, ['music', 'player', 'cover'], '', { flexible: false }),
  def('video-call', 'Video Call', videoCall, ['meeting', 'controls', 'name tag'], 'Set title to change the name tag.'),
  def('screen-share', 'Screen Share', screenShare, ['meeting', 'presenting', 'participants']),
  def('deck', 'Slide Deck', deck, ['presentation', 'slides', 'filmstrip'], 'Set title to name the deck.'),
  def('store-shot', 'Store Screenshot', storeShot, ['app listing', 'headline', 'phone'], 'Set caption for the headline and title for the smaller line.'),
  def('review-card', 'Review Card', reviewCard, ['stars', 'testimonial', 'quote']),
  def('map-callout', 'Map Callout', mapCallout, ['pin', 'pointer', 'place']),
  def('pip', 'Picture in Picture', pip, ['floating', 'mini player', 'video'], '', plain),
  def('thumbnail', 'Video Thumbnail', thumbnail, ['duration', 'title', 'channel'], '', plain),
  def('lower-third', 'Lower Third', lowerThird, ['broadcast', 'name plate', 'live'], 'Set title for the name and caption for the line under it.', plain),
  def('carousel', 'Carousel', carousel, ['arrows', 'dots', 'gallery'], '', plain),
  def('compare', 'Before and After', compare, ['slider', 'split', 'handle'], '', plain),
];
