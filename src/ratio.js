// "16/9", "16:9", "1280x800" or a plain number all mean an aspect ratio.
export const ratioOf = (v, fallback) => {
  if (typeof v === 'number' && v > 0) return v;
  const m = /^\s*([\d.]+)\s*[/:x]\s*([\d.]+)\s*$/.exec(String(v ?? ''));
  if (m && +m[2] > 0) return +m[1] / +m[2];
  const f = parseFloat(v);
  return f > 0 ? f : fallback;
};
