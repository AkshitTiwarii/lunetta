// Handhelds, players, cameras and other screens that are not a phone or a computer.
import { R, C, E, P, n, circle } from '../shapes.js';

function handheld() {
  const w = 1500, h = 650, y0 = 14;
  const parts = [
    R('shellDark', 70, 0, 250, 40, 14), R('shellDark', w - 320, 0, 250, 40, 14),
    R('shell', 0, y0, w, h - y0, 150),
    R('band', 0, y0, 296, h - y0, [150, 0, 0, 150]), R('band', w - 296, y0, 296, h - y0, [0, 150, 150, 0]),
    R('shellEdge', 2, y0 + 2, w - 4, h - y0 - 4, 148, { open: true }),
    R('bezel', 296, y0 + 44, 908, 548, 26),
    R('screen', 320, y0 + 76, 860, 484, 8),
  ];
  parts.push(C('keyDark', 160, 210, 60), C('button', 160, 210, 42));
  parts.push(R('keyDark', 138, 372, 44, 136, 9), R('keyDark', 92, 418, 136, 44, 9));
  for (const [dx, dy] of [[0, -52], [52, 0], [0, 52], [-52, 0]]) parts.push(C('keyDark', 1340 + dx, 220 + dy, 25));
  parts.push(C('keyDark', 1340, 450, 60), C('button', 1340, 450, 42));
  parts.push(R('groove', 236, 110, 34, 12, 6), R('groove', 1230, 110, 34, 12, 6));
  return { w, h, radius: 150, outline: R('x', 0, y0, w, h - y0, 150).d, color: 'graphite', mm: 280, screen: { x: 320, y: y0 + 76, w: 860, h: 484, r: 8 }, parts };
}

function handheldRetro() {
  const w = 560, h = 920;
  const parts = [
    R('shell', 0, 0, w, h, [30, 30, 96, 30]),
    R('shellEdge', 2, 2, w - 4, h - 4, [28, 28, 94, 28], { open: true }),
    P('groove', `M0 44H${w}v5H0Z`, { o: 0.5 }),
    R('keyDark', 44, 70, 472, 392, [18, 18, 64, 18]),
    R('screen', 110, 108, 340, 306, 4),
    C('led', 78, 210, 8),
    R('keyDark', 118, 548, 46, 142, 8), R('keyDark', 70, 596, 142, 46, 8),
    C('accent', 444, 588, 42), C('accent', 346, 640, 42),
  ];
  parts.push(P('groove', `M${196} ${790}l64 -22l6 17l-64 22Z`), P('groove', `M${296} ${790}l64 -22l6 17l-64 22Z`));
  for (let i = 0; i < 6; i++) parts.push(P('groove', `M${404 + i * 20} ${846}l34 -70l9 4l-34 70Z`, { o: 0.8 }));
  return { w, h, radius: 30, outline: R('x', 0, 0, w, h, [30, 30, 96, 30]).d, color: 'beige', mm: 90, screen: { x: 110, y: 108, w: 340, h: 306, r: 4 }, parts };
}

function player() {
  const w = 440, h = 730, cx = 220, cy = 520;
  const parts = [
    R('shell', 0, 0, w, h, 42),
    R('shellEdge', 2, 2, w - 4, h - 4, 40, { open: true }),
    R('bezel', 30, 30, 380, 290, 12),
    R('screen', 38, 38, 364, 274, 6),
    C('shellLight', cx, cy, 152), C('shade', cx, cy, 152, { o: 0.4 }), C('shellLight', cx, cy, 148),
    C('shell', cx, cy, 54),
    P('groove', `M${cx - 9} ${cy + 104}l14 9l-14 9ZM${cx + 9} ${cy + 104}v18h-4v-18Z`),
    P('groove', `M${cx - 118} ${cy}l12 -8v16ZM${cx - 104} ${cy}l12 -8v16Z`),
    P('groove', `M${cx + 118} ${cy}l-12 -8v16ZM${cx + 104} ${cy}l-12 -8v16Z`),
    R('groove', cx - 22, cy - 118, 44, 9, 4.5),
  ];
  return { w, h, radius: 42, color: 'silver', mm: 62, screen: { x: 38, y: 38, w: 364, h: 274, r: 6 }, parts };
}

function car() {
  const w = 1500, h = 740;
  const parts = [R('shellFlat', 0, 540, w, 200, [0, 0, 40, 40]), R('shade', 0, 540, w, 200, [0, 0, 40, 40])];
  for (const x0 of [70, 1060]) for (let i = 0; i < 4; i++) parts.push(R('groove', x0, 626 + i * 22, 370, 12, 6));
  parts.push(P('accent', `M750 640l34 58h-68Z`));
  parts.push(R('shell', 40, 0, w - 80, 610, 34), R('bezel', 50, 10, w - 100, 590, 26), R('screen', 74, 34, w - 148, 542, 12));
  return { w, h, radius: 34, outline: R('x', 40, 0, w - 80, 610, 34).d, color: 'black', mm: 380, screen: { x: 74, y: 34, w: w - 148, h: 542, r: 12 }, parts };
}

const quad = (cx, cy, w, h, deg) => {
  const a = (deg * Math.PI) / 180, co = Math.cos(a), si = Math.sin(a);
  return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(([x, y]) => [n(cx + x * co - y * si), n(cy + x * si + y * co)]);
};

function penDisplay() {
  const w = 1560, h = 900;
  const parts = [R('shell', 0, 0, w, h, 34), R('shellEdge', 2, 2, w - 4, h - 4, 32, { open: true }), R('bezel', 12, 12, w - 24, h - 24, 24), R('screen', 220, 74, 1200, 750, 6)];
  for (let i = 0; i < 6; i++) parts.push(R('key', 70, 150 + i * 92, 84, 62, 12));
  parts.push(C('key', 112, 770, 44), C('bezel', 112, 770, 20));
  const body = quad(1490, 430, 28, 580, 4), tip = quad(1490, 430, 28, 580, 4);
  parts.push(P('shellDark', `M${body.map((p) => p.join(' ')).join('L')}Z`, { over: true }));
  const bx = (tip[2][0] + tip[3][0]) / 2, by = (tip[2][1] + tip[3][1]) / 2;
  parts.push(P('keyDark', `M${tip[2].join(' ')}L${tip[3].join(' ')}L${n(bx - 9)} ${n(by + 58)}Z`, { over: true }));
  return { w, h, radius: 34, color: 'graphite', mm: 380, screen: { x: 220, y: 74, w: 1200, h: 750, r: 6 }, parts };
}

function smartDisplay() {
  const w = 1100, h = 770;
  const parts = [
    R('fabric', 110, 560, 880, 210, [30, 30, 80, 80]),
    R('shade', 110, 560, 880, 110, 0),
    R('shell', 0, 0, w, 650, 34), R('bezel', 10, 10, w - 20, 630, 26), R('screen', 46, 42, 1008, 567, 8),
    C('lens', w / 2, 26, 6),
  ];
  return { w, h, radius: 34, outline: R('x', 0, 0, w, 650, 34).d, ground: { cx: w / 2, cy: h, rx: 430, ry: 12 }, color: 'white', mm: 250, screen: { x: 46, y: 42, w: 1008, h: 567, r: 8 }, parts };
}

function camera() {
  const w = 1300, h = 860;
  const parts = [
    R('shell', 470, 0, 360, 150, [34, 34, 0, 0]),
    R('keyDark', 530, 34, 240, 96, 26), R('lens', 566, 52, 168, 60, 16),
    C('button', 1120, 86, 78), R('shellDark', 150, 46, 150, 60, [12, 12, 0, 0]),
    R('shell', 0, 96, w, h - 96, 64),
    R('shellEdge', 2, 98, w - 4, h - 100, 62, { open: true }),
    R('fabric', 1196, 180, 104, 600, [0, 50, 50, 0]),
    R('bezel', 84, 240, 800, 548, 18), R('screen', 104, 258, 760, 507, 6),
    C('keyDark', 1050, 300, 74), C('button', 1050, 300, 50),
    C('key', 1050, 560, 104), C('button', 1050, 560, 44),
    C('key', 944, 300, 26), C('key', 944, 400, 26), C('key', 960, 750, 26), C('key', 1050, 750, 26), C('accent', 1150, 750, 20),
  ];
  return { w, h, radius: 64, outline: R('x', 0, 96, w, h - 96, 64).d, color: 'black', mm: 135, screen: { x: 104, y: 258, w: 760, h: 507, r: 6 }, parts };
}

const dpad = (cx, cy, arm, t, role = 'keyDark') => [R(role, cx - t / 2, cy - arm, t, arm * 2, t * 0.2), R(role, cx - arm, cy - t / 2, arm * 2, t, t * 0.2)];
const diamond = (cx, cy, d, r, role = 'keyDark') => [[0, -d], [d, 0], [0, d], [-d, 0]].map(([dx, dy]) => C(role, cx + dx, cy + dy, r));
const stick = (cx, cy, r) => [C('keyDark', cx, cy, r), C('button', cx, cy, r * 0.68)];

function handheldSplit() {
  const w = 1560, h = 640;
  const parts = [
    R('band', 0, 0, 244, h, [118, 0, 0, 118]), R('accent', w - 244, 0, 244, h, [0, 118, 118, 0]),
    R('shell', 250, 0, 1060, h, 26), R('shellEdge', 252, 2, 1056, h - 4, 24, { open: true }),
    R('bezel', 262, 12, 1036, h - 24, 16), R('screen', 300, 50, 960, 540, 6),
    ...stick(122, 176, 50), ...diamond(122, 392, 46, 21),
    R('keyDark', 176, 66, 34, 10, 5), R('keyDark', 152, 516, 36, 36, 7),
    ...diamond(1438, 176, 46, 21), ...stick(1438, 392, 50),
    R('keyDark', 1350, 66, 34, 10, 5), R('keyDark', 1362, 54, 10, 34, 5), C('keyDark', 1390, 534, 19),
  ];
  return { w, h, radius: 118, color: 'graphite', mm: 240, screen: { x: 300, y: 50, w: 960, h: 540, r: 6 }, parts };
}

function handheldGrip() {
  const w = 1700, h = 780;
  const body = 'M130 0H1570Q1700 0 1700 130V610Q1700 780 1550 780H1480Q1390 780 1350 706Q1326 664 1270 664H430Q374 664 350 706Q310 780 220 780H150Q0 780 0 610V130Q0 0 130 0Z';
  const parts = [
    P('shell', body),
    R('bezel', 396, 44, 908, 584, 24), R('screen', 420, 66, 860, 537.5, 8),
    ...stick(206, 196, 62), ...dpad(206, 444, 74, 46),
    ...diamond(1494, 210, 58, 27), ...stick(1494, 452, 62),
    R('key', 300, 300, 70, 70, 10), R('key', 1330, 300, 70, 70, 10),
    R('groove', 318, 80, 40, 12, 6), R('groove', 1342, 80, 40, 12, 6),
  ];
  for (let i = 0; i < 5; i++) parts.push(R('groove', 300, 560 + i * 16, 70, 7, 3.5), R('groove', 1330, 560 + i * 16, 70, 7, 3.5));
  return { w, h, radius: 130, outline: body, color: 'black', mm: 298, screen: { x: 420, y: 66, w: 860, h: 537.5, r: 8 }, parts };
}

function clamshell() {
  const w = 700, h = 1150;
  const parts = [
    R('shell', 0, 0, w, 548, [46, 46, 12, 12]), R('shellEdge', 2, 2, w - 4, 544, [44, 44, 10, 10], { open: true }),
    R('bezel', 34, 34, 632, 480, 22), R('screen', 90, 79, 520, 390, 8),
    R('shellDark', 36, 540, 628, 46, 23),
    R('shell', 0, 578, w, 572, [12, 12, 64, 64]), R('shellEdge', 2, 580, w - 4, 568, [10, 10, 62, 62], { open: true }),
    ...dpad(170, 812, 78, 50), ...diamond(528, 812, 64, 34, 'key'),
    R('groove', 262, 1010, 76, 20, 10), R('groove', 362, 1010, 76, 20, 10),
    C('led', 56, 630, 7), C('accent', 644, 630, 9),
  ];
  for (const sx of [62, 638]) for (let i = 0; i < 5; i++) parts.push(C('groove', sx, 230 + i * 22, 5));
  return { w, h, radius: 46, color: 'lilac', mm: 84, screen: { x: 90, y: 79, w: 520, h: 390, r: 8 }, parts };
}

function pocketPet() {
  const w = 560, h = 720;
  const egg = 'M280 70C440 70 552 250 552 420C552 600 432 712 280 712C128 712 8 600 8 420C8 250 120 70 280 70Z';
  const parts = [
    P('button', circle(280, 44, 40) + circle(280, 44, 22), { evenodd: true }),
    P('shell', egg),
    R('shellLight', 104, 206, 352, 316, 70),
    R('bezel', 150, 246, 260, 236, 26), R('screen', 172, 266, 216, 196, 10),
    C('accent', 176, 596, 31), C('accent', 280, 620, 31), C('accent', 384, 596, 31),
  ];
  return { w, h, radius: 200, outline: egg, color: 'yellow', mm: 42, screen: { x: 172, y: 266, w: 216, h: 196, r: 10 }, parts };
}

function calculator() {
  const w = 620, h = 990;
  const parts = [
    R('shell', 0, 0, w, h, 50), R('shellEdge', 2, 2, w - 4, h - 4, 48, { open: true }),
    R('bezel', 48, 58, 524, 194, 20), R('screen', 68, 76, 484, 158, 8),
    R('keyDark', 380, 284, 192, 44, 8),
  ];
  for (let i = 1; i < 4; i++) parts.push(R('groove', 380 + i * 48 - 1, 284, 2, 44, 0));
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    const role = i === 3 ? 'accent' : j === 0 ? 'keyDark' : 'key';
    parts.push(R(role, 48 + i * 135, 366 + j * 118, 119, 94, 22));
  }
  return { w, h, radius: 50, color: 'graphite', mm: 78, screen: { x: 68, y: 76, w: 484, h: 158, r: 8 }, parts };
}

function pager() {
  const w = 820, h = 540;
  const parts = [
    R('shellDark', 250, 0, 320, 70, [16, 16, 0, 0]),
    R('shell', 0, 40, w, 500, 58), R('shellEdge', 2, 42, w - 4, 496, 56, { open: true }),
    R('bezel', 56, 96, 708, 216, 18), R('screen', 78, 116, 664, 176, 6),
    R('key', 78, 368, 250, 96, 48), R('accent', 360, 368, 150, 96, 48),
    R('key', 544, 368, 92, 96, 22), R('key', 650, 368, 92, 96, 22),
    P('groove', 'M576 416l28 -18v36Z'), P('groove', 'M710 416l-28 -18v36Z'),
  ];
  return { w, h, radius: 58, outline: R('x', 0, 40, w, 500, 58).d, color: 'graphite', mm: 72, screen: { x: 78, y: 116, w: 664, h: 176, r: 6 }, parts };
}

function recorder() {
  const w = 340, h = 990;
  const parts = [];
  for (const mx of [44, 196]) {
    parts.push(R('keyDark', mx, 0, 100, 130, [44, 44, 8, 8]));
    for (let i = 0; i < 4; i++) parts.push(R('groove', mx + 16, 28 + i * 20, 68, 8, 4));
  }
  parts.push(
    R('shell', 0, 90, w, 900, 52), R('shellEdge', 2, 92, w - 4, 896, 50, { open: true }),
    R('bezel', 32, 136, 276, 256, 14), R('screen', 46, 150, 248, 228, 6),
    C('keyDark', 170, 510, 74), C('accent', 170, 510, 54),
  );
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) parts.push(R('key', 36 + i * 92, 630 + j * 82, 84, 62, 16));
  for (let i = 0; i < 6; i++) parts.push(R('groove', 80, 830 + i * 20, 180, 8, 4));
  return { w, h, radius: 52, outline: R('x', 0, 90, w, 900, 52).d + R('x', 44, 0, 252, 130, 30).d, color: 'silver', mm: 42, screen: { x: 46, y: 150, w: 248, h: 228, r: 6 }, parts };
}

function pda() {
  const w = 630, h = 1010, y0 = 26;
  const parts = [
    R('keyDark', 592, 0, 20, 620, 10), R('accent', 594, 0, 16, 26, [8, 8, 0, 0]),
    R('shell', 0, y0, 600, h - y0, [42, 42, 76, 76]), R('shellEdge', 2, y0 + 2, 596, h - y0 - 4, [40, 40, 74, 74], { open: true }),
    R('bezel', 40, y0 + 56, 520, 648, 14), R('screen', 56, y0 + 72, 488, 616, 4),
    C('key', 106, y0 + 830, 44), C('key', 214, y0 + 858, 44), C('key', 386, y0 + 858, 44), C('key', 494, y0 + 830, 44),
    R('keyDark', 270, y0 + 790, 60, 124, 30), R('button', 282, y0 + 836, 36, 32, 10),
    C('led', 560, y0 + 30, 5), R('groove', 250, y0 + 22, 100, 10, 5),
  ];
  return { w, h, radius: 42, outline: R('x', 0, y0, 600, h - y0, [42, 42, 76, 76]).d, color: 'graphite', mm: 78, screen: { x: 56, y: y0 + 72, w: 488, h: 616, r: 4 }, parts };
}

function gps() {
  const w = 1100, h = 1010, y0 = 350;
  const cup = 'M300 96Q550 6 800 96Q812 102 812 116V132H288V116Q288 102 300 96Z';
  const parts = [
    R('accent', 596, 176, 150, 34, 17),
    P('keyDark', cup),
    R('shellDark', 480, 126, 140, 110, [0, 0, 30, 30]),
    R('shellDark', 518, 220, 64, 120, 0),
    C('shellDark', 550, y0 - 4, 58), C('key', 550, y0 - 24, 20),
    R('shell', 0, y0, w, 660, 54), R('shellEdge', 2, y0 + 2, w - 4, 656, 52, { open: true }),
    R('bezel', 30, y0 + 30, 1040, 600, 32), R('screen', 70, y0 + 60, 960, 540, 10),
    C('led', 1048, y0 + 330, 5),
  ];
  return { w, h, radius: 54, outline: R('x', 0, y0, w, 660, 54).d + R('x', 480, 126, 140, 230, 0).d + cup, color: 'black', mm: 160, screen: { x: 70, y: y0 + 60, w: 960, h: 540, r: 10 }, parts };
}

function actionCamera() {
  const w = 780, h = 650;
  const parts = [
    R('button', 110, 8, 170, 50, [16, 16, 0, 0]), R('accent', 150, 0, 90, 16, 8),
    R('shellDark', 300, 520, 54, 130, [0, 0, 27, 27]), R('shellDark', 426, 520, 54, 130, [0, 0, 27, 27]),
    C('groove', 327, 608, 13), C('groove', 453, 608, 13),
    R('shell', 0, 44, w, 500, 64), R('shellEdge', 2, 46, w - 4, 496, 62, { open: true }),
    R('bezel', 26, 70, 728, 448, 42), R('screen', 62, 98, 656, 392, 14),
    R('groove', 746, 180, 8, 230, 4), C('led', 390, 500, 4),
  ];
  return { w, h, radius: 64, outline: R('x', 0, 44, w, 500, 64).d, color: 'black', mm: 70, screen: { x: 62, y: 98, w: 656, h: 392, r: 14 }, parts };
}

function camcorder() {
  const w = 1510, h = 730;
  const parts = [
    R('button', 950, 26, 170, 50, [18, 18, 0, 0]), R('keyDark', 1170, 6, 190, 70, [24, 24, 0, 0]),
    R('shellDark', 1380, 190, 130, 340, [0, 34, 34, 0]), R('lens', 1478, 222, 32, 276, [0, 18, 18, 0]),
    R('shell', 836, 60, 570, 610, [50, 130, 130, 50]), R('shellEdge', 838, 62, 566, 606, [48, 128, 128, 48], { open: true }),
    C('keyDark', 1256, 196, 74), C('button', 1256, 196, 50), R('accent', 1250, 150, 12, 44, 6),
    R('keyDark', 880, 372, 500, 150, 40), R('fabric', 880, 392, 500, 110, 0),
    R('groove', 930, 150, 190, 12, 6), R('groove', 930, 180, 130, 12, 6),
    C('accent', 1310, 596, 30), R('key', 900, 572, 200, 50, 25),
    R('shellDark', 792, 190, 56, 360, 12),
    R('shell', 0, 110, 800, 520, 32), R('shellEdge', 2, 112, 796, 516, 30, { open: true }),
    R('bezel', 20, 130, 760, 480, 20), R('screen', 52, 174.25, 696, 391.5, 6),
  ];
  return { w, h, radius: 40, outline: R('x', 0, 110, 800, 520, 32).d + R('x', 836, 60, 570, 610, 90).d + R('x', 1380, 190, 130, 340, 30).d, color: 'silver', mm: 230, screen: { x: 52, y: 174.25, w: 696, h: 391.5, r: 6 }, parts };
}

function droneController() {
  const w = 1500, h = 800, y0 = 170;
  const parts = [
    R('shellDark', 372, 0, 46, 210, 20), R('shellDark', 1082, 0, 46, 210, 20),
    R('shell', 0, y0, w, 630, [96, 96, 230, 230]), R('shellEdge', 2, y0 + 2, w - 4, 626, [94, 94, 228, 228], { open: true }),
    R('bezel', 384, y0 + 50, 732, 452, 22), R('screen', 410, y0 + 84.75, 680, 382.5, 8),
    ...stick(196, y0 + 236, 92), C('keyDark', 196, y0 + 236, 24),
    ...stick(1304, y0 + 236, 92), C('keyDark', 1304, y0 + 236, 24),
    R('key', 136, y0 + 400, 120, 52, 26), R('accent', 1244, y0 + 400, 120, 52, 26),
    R('button', 60, y0 - 12, 170, 30, [12, 12, 0, 0]), R('button', 1270, y0 - 12, 170, 30, [12, 12, 0, 0]),
  ];
  for (let i = 0; i < 4; i++) parts.push(C('led', 690 + i * 40, y0 + 560, 8));
  return { w, h, radius: 96, outline: R('x', 0, y0, w, 630, [96, 96, 230, 230]).d, color: 'graphite', mm: 190, screen: { x: 410, y: y0 + 84.75, w: 680, h: 382.5, r: 8 }, parts };
}

function cardReader() {
  const w = 560, h = 1090, y0 = 90;
  let zig = 'M130 110V16';
  for (let i = 0; i < 10; i++) zig += `l15 ${i % 2 ? 14 : -14}`;
  zig += 'V110Z';
  const parts = [
    R('shell', 0, y0, w, 1000, [64, 64, 96, 96]), R('shellEdge', 2, y0 + 2, w - 4, 996, [62, 62, 94, 94], { open: true }),
    R('keyDark', 96, y0 + 14, 368, 28, 12),
    P('paper', zig), R('groove', 160, 50, 150, 7, 3.5, { o: 0.5 }), R('groove', 160, 72, 100, 7, 3.5, { o: 0.5 }),
    R('bezel', 48, y0 + 86, 464, 336, 18), R('screen', 66, y0 + 104, 428, 300, 6),
  ];
  for (let j = 0; j < 4; j++) for (let i = 0; i < 3; i++) parts.push(R('key', 66 + i * 148, y0 + 474 + j * 98, 132, 76, 18));
  ['dotR', 'dotY', 'dotG'].forEach((role, i) => parts.push(R(role, 66 + i * 148, y0 + 474 + 4 * 98, 132, 62, 18)));
  return { w, h, radius: 64, outline: R('x', 0, y0, w, 1000, [64, 64, 96, 96]).d, color: 'graphite', mm: 82, screen: { x: 66, y: y0 + 104, w: 428, h: 300, r: 6 }, parts };
}

function scanner() {
  const w = 620, h = 1190;
  const parts = [
    P('shellDark', 'M80 0H540Q570 0 580 26L620 150H0L40 26Q50 0 80 0Z'), R('lens', 130, 34, 360, 54, 14),
    R('accent', 0, 420, 34, 170, [10, 0, 0, 10]), R('accent', 586, 420, 34, 170, [0, 10, 10, 0]),
    R('shell', 20, 130, 580, 1060, [30, 30, 84, 84]), R('shellEdge', 22, 132, 576, 1056, [28, 28, 82, 82], { open: true }),
    R('bezel', 62, 178, 496, 580, 16), R('screen', 80, 196, 460, 544, 4),
    R('accent', 200, 792, 220, 72, 22),
  ];
  for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) parts.push(R('key', 84 + i * 116, 900 + j * 84, 100, 62, 14));
  return { w, h, radius: 30, outline: R('x', 20, 130, 580, 1060, [30, 30, 84, 84]).d + 'M40 20H580L620 150H0Z', color: 'graphite', mm: 84, screen: { x: 80, y: 196, w: 460, h: 544, r: 4 }, parts };
}

function thermostat() {
  const w = 660, c = 330;
  const parts = [C('shellH', c, c, 330), C('shell', c, c, 322), C('shellEdge', c, c, 318, { open: true })];
  for (let i = 0; i < 48; i++) {
    const q = quad(c + Math.cos((i * Math.PI) / 24) * 290, c + Math.sin((i * Math.PI) / 24) * 290, i % 4 === 0 ? 30 : 18, 5, i * 7.5);
    parts.push(P('groove', `M${q.map((pt) => pt.join(' ')).join('L')}Z`));
  }
  parts.push(C('bezel', c, c, 262), R('screen', c - 244, c - 244, 488, 488, 244));
  return { w, h: w, radius: 330, outline: circle(c, c, 330), color: 'silver', mm: 84, screen: { x: c - 244, y: c - 244, w: 488, h: 488, r: 244 }, parts };
}

function wallPanel() {
  const w = 640, h = 910;
  const parts = [
    R('shell', 0, 0, w, h, 40), R('shellEdge', 2, 2, w - 4, h - 4, 38, { open: true }),
    R('bezel', 48, 48, 544, 544, 22), R('screen', 68, 68, 504, 504, 8),
  ];
  for (let i = 0; i < 3; i++) parts.push(R('key', 68 + i * 176, 650, 152, 160, 26));
  parts.push(C('groove', 144, 730, 26), R('groove', 300, 724, 40, 12, 6), R('groove', 314, 710, 12, 40, 6), R('groove', 476, 724, 40, 12, 6));
  parts.push(C('led', 320, 862, 6));
  return { w, h, radius: 40, color: 'white', mm: 86, screen: { x: 68, y: 68, w: 504, h: 504, r: 8 }, parts };
}

function intercom() {
  const w = 1000, h = 760;
  const parts = [
    R('shell', 0, 0, w, h, 42), R('shellEdge', 2, 2, w - 4, h - 4, 40, { open: true }),
    R('bezel', 40, 40, 640, 490, 18), R('screen', 60, 60, 600, 450, 6),
    C('key', 784, 400, 46), C('accent', 900, 400, 46),
  ];
  for (let i = 0; i < 9; i++) parts.push(R('groove', 738, 70 + i * 28, 208, 12, 6));
  for (let i = 0; i < 4; i++) parts.push(R('key', 60 + i * 160, 588, 136, 100, 22));
  parts.push(R('key', 738, 588, 208, 100, 22), C('groove', 842, 500, 7), C('led', 842, 720, 5));
  return { w, h, radius: 42, color: 'white', mm: 220, screen: { x: 60, y: 60, w: 600, h: 450, r: 6 }, parts };
}

function portableTv() {
  const w = 900, h = 880, y0 = 120;
  const ant = quad(742, 76, 8, 250, 52);
  const parts = [
    P('key', `M${ant.map((pt) => pt.join(' ')).join('L')}Z`), C('key', 842, 0 + 10, 10),
    P('shellDark', 'M250 132V76Q250 34 292 34H608Q650 34 650 76V132H612V88Q612 70 594 70H306Q288 70 288 88V132Z'),
    R('shellDark', 90, 820, 130, 60, [0, 0, 14, 14]), R('shellDark', 680, 820, 130, 60, [0, 0, 14, 14]),
    R('shell', 0, y0, w, 720, 74), R('shellEdge', 2, y0 + 2, w - 4, 716, 72, { open: true }),
    R('bezel', 48, y0 + 50, 566, 450, 60), R('shade', 62, y0 + 64, 538, 422, 52), R('screen', 81, y0 + 87.5, 500, 375, 46),
    C('keyDark', 756, y0 + 150, 82), C('button', 756, y0 + 150, 58), R('accent', 750, y0 + 96, 12, 50, 6),
    C('keyDark', 756, y0 + 330, 56), C('button', 756, y0 + 330, 38), R('groove', 751, y0 + 296, 10, 34, 5),
    R('key', 60, y0 + 560, 150, 60, 14), R('groove', 250, y0 + 584, 330, 12, 6),
  ];
  for (let i = 0; i < 8; i++) parts.push(R('groove', 664, y0 + 440 + i * 28, 186, 12, 6));
  return { w, h, radius: 74, outline: R('x', 0, y0, w, 720, 74).d, ground: { cx: 450, cy: h, rx: 400, ry: 11 }, color: 'orange', mm: 300, screen: { x: 81, y: y0 + 87.5, w: 500, h: 375, r: 46 }, parts };
}

function lcdGame() {
  const w = 1300, h = 760;
  const parts = [
    R('shell', 0, 0, w, h, 72), R('shellEdge', 2, 2, w - 4, h - 4, 70, { open: true }),
    R('shellLight', 44, 44, 1212, 672, 46),
    R('bezel', 378, 126, 544, 408, 18), R('screen', 404, 150, 492, 360, 6),
    ...dpad(192, 430, 92, 60), C('accent', 1108, 430, 66), C('shade', 1108, 430, 66),
    R('groove', 96, 120, 200, 30, 8), R('groove', 404, 584, 492, 9, 4.5),
  ];
  for (let i = 0; i < 3; i++) parts.push(R('key', 986 + i * 88, 116, 70, 32, 16));
  return { w, h, radius: 72, color: 'gold', mm: 112, screen: { x: 404, y: 150, w: 492, h: 360, r: 6 }, parts };
}

function carPortrait() {
  const w = 1300, h = 1500;
  const parts = [
    R('shellFlat', 280, 560, 740, 940, [0, 0, 80, 80]), R('shade', 280, 560, 740, 940, [0, 0, 80, 80]),
    R('shellFlat', 0, 0, w, 640, [60, 60, 30, 30]), R('shade', 0, 0, w, 120, [60, 60, 0, 0]),
  ];
  for (const vx of [44, 986]) {
    parts.push(R('keyDark', vx, 250, 270, 190, 28));
    for (let i = 0; i < 4; i++) parts.push(R('key', vx + 16, 272 + i * 40, 238, 22, 6));
    parts.push(C('accent', vx + 135, 345, 16));
  }
  parts.push(
    C('keyDark', 470, 1330, 66), C('button', 470, 1330, 46), C('keyDark', 830, 1330, 66), C('button', 830, 1330, 46),
    P('accent', 'M650 1284l46 80h-92Z'), R('groove', 560, 1420, 180, 14, 7),
    R('shell', 338, 90, 624, 1110, 40), R('shellEdge', 340, 92, 620, 1106, 38, { open: true }),
    R('bezel', 350, 102, 600, 1086, 30), R('screen', 374, 128, 552, 1034, 12),
  );
  return { w, h, radius: 60, outline: R('x', 0, 0, w, 640, 60).d + R('x', 280, 560, 740, 940, 80).d + R('x', 338, 90, 624, 1110, 40).d, color: 'graphite', mm: 420, screen: { x: 374, y: 128, w: 552, h: 1034, r: 12 }, parts };
}

function carCluster() {
  const w = 1500, h = 840;
  const hood = 'M0 840V340Q0 70 400 34Q750 4 1100 34Q1500 70 1500 340V840Z';
  const parts = [
    P('shellFlat', hood), P('shade', 'M0 340Q0 70 400 34Q750 4 1100 34Q1500 70 1500 340Q1500 130 1100 100Q750 74 400 100Q0 130 0 340Z'),
    R('shell', 150, 190, 1200, 480, [190, 190, 60, 60]),
    R('bezel', 166, 206, 1168, 448, [176, 176, 46, 46]), R('screen', 250, 250, 1000, 375, 18),
    P('key', 'M40 840Q750 600 1460 840H1340Q750 700 160 840Z'), P('keyDark', 'M690 668H810V748Q750 738 690 748Z'),
    C('led', 200, 610, 6), C('accent', 1300, 610, 8),
  ];
  return { w, h, radius: 40, outline: hood, color: 'graphite', mm: 520, screen: { x: 250, y: 250, w: 1000, h: 375, r: 18 }, parts };
}

const def = (id, name, make, tags, colors, note = '') => ({ id, name, family: 'gadget', colors, tags, note, make });

export const gadgets = [
  def('handheld', 'Handheld Console', handheld, ['gaming', 'controller', 'wide'], ['graphite', 'black', 'white', 'red', 'blue'], 'The band option colours the two grips.'),
  def('handheld-retro', 'Handheld Retro', handheldRetro, ['gaming', 'brick', '8 bit'], ['beige', 'graphite', 'yellow', 'teal', 'purple', 'red']),
  def('player', 'Music Player', player, ['click wheel', 'retro'], ['silver', 'white', 'black', 'pink', 'blue', 'sage']),
  def('car', 'Car Display', car, ['dashboard', 'infotainment', 'wide'], ['black', 'graphite', 'sand']),
  def('pen-display', 'Pen Display', penDisplay, ['drawing tablet', 'stylus', 'art'], ['graphite', 'black', 'silver']),
  def('smart-display', 'Smart Display', smartDisplay, ['home', 'speaker', 'kitchen'], ['white', 'graphite', 'sand', 'sage']),
  def('camera', 'Camera', camera, ['photo', 'lcd', 'back'], ['black', 'silver', 'graphite']),
  def('handheld-split', 'Handheld Split', handheldSplit, ['gaming', 'detachable', 'two tone'], ['graphite', 'black', 'white', 'sky'], 'The band option colours the left controller and accent colours the right one.'),
  def('handheld-grip', 'Handheld Grip', handheldGrip, ['gaming', 'pc', 'grips'], ['black', 'graphite', 'white', 'midnight'], 'A wide handheld with deep grips that hang below the screen.'),
  def('handheld-clamshell', 'Handheld Clamshell', clamshell, ['gaming', 'folding', 'hinge'], ['lilac', 'silver', 'graphite', 'pink', 'sky', 'red', 'white']),
  def('pocket-pet', 'Pocket Pet', pocketPet, ['toy', 'egg', 'keychain', 'pixel'], ['yellow', 'pink', 'sky', 'purple', 'teal', 'white', 'red'], 'An egg shaped toy with a tiny square screen.'),
  def('calculator', 'Calculator', calculator, ['numbers', 'keys', 'desk'], ['graphite', 'white', 'black', 'sand', 'sage', 'pink'], 'The screen is the number display, so wide and short pictures fit best.'),
  def('pager', 'Pager', pager, ['retro', 'message', 'one line'], ['graphite', 'black', 'teal', 'purple', 'red']),
  def('voice-recorder', 'Voice Recorder', recorder, ['audio', 'microphone', 'podcast'], ['silver', 'graphite', 'black', 'white']),
  def('pda', 'Pocket Organiser', pda, ['stylus', 'retro', 'palm'], ['graphite', 'silver', 'black', 'sky']),
  def('gps', 'Sat Nav', gps, ['navigation', 'map', 'suction mount'], ['black', 'graphite', 'silver'], 'A navigation unit hanging from a windscreen mount.'),
  def('action-camera', 'Action Camera', actionCamera, ['video', 'sport', 'mount'], ['black', 'graphite', 'silver', 'white']),
  def('camcorder', 'Camcorder', camcorder, ['video', 'flip screen', 'retro'], ['silver', 'graphite', 'black', 'red'], 'The screen is the panel that flips out from the side.'),
  def('drone-controller', 'Drone Controller', droneController, ['remote', 'sticks', 'antenna'], ['graphite', 'white', 'silver', 'black']),
  def('card-reader', 'Card Reader', cardReader, ['payment', 'receipt', 'keypad', 'shop'], ['graphite', 'black', 'white', 'blue']),
  def('scanner', 'Barcode Scanner', scanner, ['warehouse', 'rugged', 'keypad'], ['graphite', 'black', 'yellow', 'blue']),
  def('thermostat', 'Thermostat', thermostat, ['round', 'home', 'dial'], ['silver', 'graphite', 'black', 'gold', 'white'], 'The screen is a full circle.'),
  def('wall-panel', 'Wall Panel', wallPanel, ['home', 'switch', 'square'], ['white', 'black', 'graphite', 'sand', 'silver']),
  def('intercom', 'Door Intercom', intercom, ['home', 'entry', 'video'], ['white', 'silver', 'graphite', 'black']),
  def('portable-tv', 'Portable Television', portableTv, ['retro', 'antenna', 'dials'], ['orange', 'red', 'white', 'yellow', 'sky', 'graphite']),
  def('lcd-game', 'Pocket Game', lcdGame, ['retro', 'gaming', 'flat'], ['gold', 'silver', 'red', 'sky', 'sage', 'graphite'], 'A flat pocket game with one small screen in the middle.'),
  def('car-portrait', 'Car Display Tall', carPortrait, ['dashboard', 'infotainment', 'portrait'], ['graphite', 'black', 'sand', 'walnut']),
  def('car-cluster', 'Car Cluster', carCluster, ['dashboard', 'gauges', 'wide'], ['graphite', 'black', 'sand', 'red'], 'The driver display under its hood, seen over the steering wheel.'),
];
void P; void E;
