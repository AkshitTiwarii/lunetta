// Tiny shape vocabulary. A frame is a list of parts, and a part is a shape plus a role.
// The finish decides how each role is painted, so one drawing gives three looks.

const n = (v) => +(+v).toFixed(2);

// Rounded rectangle as a path. r is a number or [topLeft, topRight, bottomRight, bottomLeft].
export function rr(x, y, w, h, r = 0) {
  let [a, b, c, d] = Array.isArray(r) ? r : [r, r, r, r];
  const m = Math.min(w, h) / 2;
  a = Math.min(a, m); b = Math.min(b, m); c = Math.min(c, m); d = Math.min(d, m);
  const arc = (rad, ex, ey) => (rad ? `A${n(rad)} ${n(rad)} 0 0 1 ${n(ex)} ${n(ey)}` : '');
  return [
    `M${n(x + a)} ${n(y)}`,
    `H${n(x + w - b)}`, arc(b, x + w, y + b),
    `V${n(y + h - c)}`, arc(c, x + w - c, y + h),
    `H${n(x + d)}`, arc(d, x, y + h - d),
    `V${n(y + a)}`, arc(a, x + a, y),
    'Z',
  ].filter(Boolean).join('');
}

export const circle = (cx, cy, r) =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

export const ellipse = (cx, cy, rx, ry) =>
  `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0Z`;

export const line = (x1, y1, x2, y2) => `M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`;

// Part constructors. `o` carries extras: { over: true } draws above the screen content.
export const R = (role, x, y, w, h, r = 0, o = {}) => ({ role, d: rr(x, y, w, h, r), ...o });
export const C = (role, cx, cy, r, o = {}) => ({ role, d: circle(cx, cy, r), ...o });
export const E = (role, cx, cy, rx, ry, o = {}) => ({ role, d: ellipse(cx, cy, rx, ry), ...o });
export const P = (role, d, o = {}) => ({ role, d, ...o });
export const L = (role, x1, y1, x2, y2, o = {}) => ({ role, d: line(x1, y1, x2, y2), open: true, ...o });
export const T = (role, x, y, text, o = {}) => ({ role, text, x, y, ...o });

export { n };
