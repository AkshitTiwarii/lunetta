#!/usr/bin/env node
/*! lunetta v0.1.1 | MIT License | https://akshittiwari.cv */
// lunetta shot.png --frame phone --out framed.svg
import { readFile, writeFile } from 'node:fs/promises';
import { basename, extname, resolve } from 'node:path';
import { svg, scene, list, families, layoutNames, backdropNames, poses, finishes, shadows } from '../src/index.js';
import { probe, dataURI } from '../src/image.js';

const HELP = `lunetta: put a screenshot inside a frame.

Usage
  lunetta <image> [more images] [options]
  lunetta list [family]

Options
  -f, --frame <id>        Which frame to use. The default is phone.
  -o, --out <file>        Where to write. End it in .svg or .png. The default is <image>.framed.svg.
      --finish <name>     ${finishes.join(', ')}
      --color <colour>    A palette name such as silver, or any hex colour.
      --shadow <name>     ${shadows.join(', ')}
      --pose <name>       ${Object.keys(poses).join(', ')}
      --background <bg>   ${backdropNames.join(', ')}, or any hex colour.
      --padding <n>       Space around the frame, as a share of its size. Try 0.1.
      --width <px>        Width of the finished picture.
      --ratio <w/h>       Shape of the window for browser, window and print frames.
                          Without it these frames take the shape of your image.
      --landscape         Turn a phone or tablet on its side.
      --glare             Add a soft reflection over the screen.
      --scroll            Animate a tall screenshot so it scrolls inside the frame (SVG only).
      --scene <name>      Arrange several frames together: ${layoutNames.join(', ')}.
      --url, --title, --tabs, --caption, --theme, --band, --accent, --bezel, --fit, --position, --rotate, --radius
  -h, --help              Show this help.

Examples
  lunetta home.png -f laptop -o hero.svg --shadow float --background moon
  lunetta long-page.png -f phone --scroll -o demo.svg
  lunetta desktop.png mobile.png --scene duo -o both.png
`;

const FLAGS = new Set(['landscape', 'glare', 'scroll', 'help']);
const ALIAS = { f: 'frame', o: 'out', h: 'help', d: 'frame', c: 'color', b: 'background', w: 'width' };

function parse(argv) {
  const opts = {}, files = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('-') && a.length > 1) {
      let [k, v] = a.replace(/^--?/, '').split('=');
      k = ALIAS[k] || k;
      if (FLAGS.has(k)) opts[k] = v == null ? true : v !== 'false';
      else opts[k] = v ?? argv[++i];
    } else files.push(a);
  }
  return { opts, files };
}

async function load(file) {
  const buf = await readFile(resolve(file));
  const info = probe(buf);
  if (!info.type) throw new Error(`${file} is not a PNG, JPEG, GIF, WebP, AVIF or SVG image.`);
  return { ...info, uri: dataURI(buf, info.type) };
}

async function main() {
  const { opts, files } = parse(process.argv.slice(2));
  if (opts.help || (!files.length && !opts.scene)) return process.stdout.write(HELP);

  if (files[0] === 'list') {
    const fam = files[1];
    if (fam && !families().includes(fam)) throw new Error(`There is no family called "${fam}". The families are ${families().join(', ')}.`);
    for (const f of list(fam)) process.stdout.write(`${f.id.padEnd(24)}${f.family.padEnd(10)}${f.name}\n`);
    return undefined;
  }

  const images = await Promise.all(files.map(load));
  const num = (k) => (opts[k] != null ? +opts[k] : undefined);
  const o = {
    ...opts,
    padding: num('padding'), width: num('width'), rotate: num('rotate'), radius: num('radius'),
    tabs: opts.tabs ? String(opts.tabs).split(',').map((s) => s.trim()) : undefined,
    shadow: opts.shadow ?? 'soft',
  };
  delete o.out; delete o.frame; delete o.scene; delete o.help;
  for (const k of Object.keys(o)) if (o[k] === undefined) delete o[k];

  let out;
  if (opts.scene) {
    if (!layoutNames.includes(opts.scene)) throw new Error(`There is no scene called "${opts.scene}". The scenes are ${layoutNames.join(', ')}.`);
    out = scene(opts.scene, { ...o, src: images.map((i) => i.uri) });
  } else {
    const img = images[0];
    const frame = opts.frame || 'phone';
    const meta = list().find((f) => f.id === frame);
    if (meta && meta.flexible && !o.ratio && img.width && img.height) o.ratio = img.width / img.height;
    out = svg(frame, { ...o, src: img.uri, imageWidth: img.width, imageHeight: img.height });
  }

  const target = resolve(opts.out || `${basename(files[0], extname(files[0]))}.framed.svg`);
  if (/\.png$/i.test(target)) {
    let Resvg;
    try {
      ({ Resvg } = await import('@resvg/resvg-js'));
    } catch {
      throw new Error('Writing a PNG needs one extra package. Run "npm install @resvg/resvg-js" and try again, or write an .svg instead.');
    }
    const png = new Resvg(out, { fitTo: o.width ? { mode: 'width', value: o.width } : { mode: 'zoom', value: 1 }, font: { loadSystemFonts: true } }).render().asPng();
    await writeFile(target, png);
  } else {
    await writeFile(target, out);
  }
  process.stdout.write(`Wrote ${target}\n`);
  return undefined;
}

main().catch((err) => {
  process.stderr.write(`${err.message}\n`);
  process.exitCode = 1;
});
