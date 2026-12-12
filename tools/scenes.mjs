import { Resvg } from '@resvg/resvg-js';
import { writeFileSync } from 'node:fs';
import { scene, layoutNames } from '../src/index.js';
const demo = 'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><linearGradient id="a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff8a5b"/><stop offset="1" stop-color="#5b6cff"/></linearGradient></defs><rect width="400" height="400" fill="url(#a)"/></svg>`).toString('base64');
for (const n of layoutNames) {
  const s = scene(n, { src: [demo], background: 'moon', width: 900 });
  writeFileSync(`/tmp/scene-${n}.png`, new Resvg(s).render().asPng());
}
