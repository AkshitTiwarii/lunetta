// The image link: /api/frame?src=https://example.com/shot.png&frame=browser
// It fetches a public picture, wraps it in a frame and answers with one SVG,
// so a frame can sit in a README or anywhere else that only takes an image.
import https from 'node:https';
import dns from 'node:dns/promises';
import net from 'node:net';
import { svg, list } from '../src/index.js';
import { probe, dataURI } from '../src/image.js';

const MAX_BYTES = 4 * 1024 * 1024;
const TIMEOUT = 6000;
const TYPES = new Set(['image/png', 'image/jpeg', 'image/gif', 'image/webp']);
const TEXT = ['frame', 'finish', 'color', 'band', 'accent', 'bezel', 'theme', 'shadow', 'pose', 'background', 'url', 'title', 'caption', 'fit', 'position'];
const NUMBERS = ['padding', 'width', 'radius', 'rotate', 'backgroundRadius'];
const FLAGS = ['landscape', 'glare', 'scroll'];

export class Refusal extends Error {
  constructor(message, status = 400) {
    super(message);
    this.status = status;
  }
}

// True for every address that is not on the public internet.
export function isPrivate(ip) {
  if (net.isIPv4(ip)) {
    const [a, b, c] = ip.split('.').map(Number);
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) ||
      (a === 192 && b === 0 && (c === 0 || c === 2)) || (a === 198 && (b === 18 || b === 19)) ||
      (a === 198 && b === 51 && c === 100) || (a === 203 && b === 0 && c === 113);
  }
  if (net.isIPv6(ip)) {
    const s = ip.toLowerCase();
    const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/.exec(s);
    if (mapped) return isPrivate(mapped[1]);
    return s === '::' || s === '::1' || s.startsWith('::ffff:') || s.startsWith('64:ff9b:') ||
      /^f[cd]/.test(s) || /^fe[89ab]/.test(s) || s.startsWith('ff') || s.startsWith('2001:db8');
  }
  return true;
}

export function checkURL(raw) {
  let url;
  try {
    url = new URL(String(raw || ''));
  } catch {
    throw new Refusal('The src has to be a full web address, such as https://example.com/shot.png.');
  }
  if (url.protocol !== 'https:') throw new Refusal('The src has to start with https.');
  if (url.username || url.password) throw new Refusal('The src cannot carry a user name or password.');
  if (url.port && url.port !== '443') throw new Refusal('The src has to use the standard https port.');
  const host = url.hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host) && isPrivate(host)) throw new Refusal('The src points at a private address.');
  if (!host.includes('.') && !net.isIP(host)) throw new Refusal('The src points at a private address.');
  return url;
}

async function publicAddress(hostname) {
  const host = hostname.replace(/^\[|\]$/g, '');
  if (net.isIP(host)) return { address: host, family: net.isIPv4(host) ? 4 : 6 };
  let found;
  try {
    found = await dns.lookup(host, { all: true });
  } catch {
    throw new Refusal('The address in src could not be found.', 404);
  }
  if (!found.length || found.some((a) => isPrivate(a.address))) throw new Refusal('The src points at a private address.');
  return found[0];
}

// Fetches one picture. The connection is pinned to the address that was checked,
// so a host cannot answer the check with one address and the request with another.
export async function fetchImage(raw, hops = 0) {
  const url = checkURL(raw);
  const pin = await publicAddress(url.hostname);
  return new Promise((resolve, reject) => {
    const req = https.get(url, {
      timeout: TIMEOUT,
      headers: { accept: 'image/png,image/jpeg,image/webp,image/gif', 'user-agent': 'lunetta-frame' },
      lookup: (_h, o, cb) => (o && o.all ? cb(null, [pin]) : cb(null, pin.address, pin.family)),
    }, (res) => {
      const { statusCode = 0, headers } = res;
      if (statusCode >= 300 && statusCode < 400 && headers.location) {
        res.resume();
        if (hops >= 3) return reject(new Refusal('The src redirects too many times.'));
        return fetchImage(new URL(headers.location, url).href, hops + 1).then(resolve, reject);
      }
      if (statusCode !== 200) {
        res.resume();
        return reject(new Refusal(`The picture answered with status ${statusCode}.`, 404));
      }
      if (Number(headers['content-length']) > MAX_BYTES) {
        res.destroy();
        return reject(new Refusal('The picture is larger than 4 MB.', 413));
      }
      const chunks = [];
      let size = 0;
      res.on('data', (c) => {
        size += c.length;
        if (size > MAX_BYTES) {
          res.destroy();
          reject(new Refusal('The picture is larger than 4 MB.', 413));
        } else chunks.push(c);
      });
      res.on('end', () => resolve(Buffer.concat(chunks)));
      res.on('error', () => reject(new Refusal('The picture could not be read.', 502)));
    });
    req.on('timeout', () => req.destroy(new Refusal('The picture took too long to arrive.', 504)));
    req.on('error', (e) => reject(e instanceof Refusal ? e : new Refusal('The picture could not be fetched.', 502)));
  });
}

// Turns a picture and the query into the finished SVG. It never touches the network.
export function frameFor(buf, query = {}) {
  const info = probe(buf);
  if (!TYPES.has(info.type)) throw new Refusal('The src has to be a PNG, JPEG, WebP or GIF picture.', 415);
  const id = String(query.frame || 'browser');
  const meta = list().find((f) => f.id === id);
  if (!meta) throw new Refusal(`There is no frame called "${id.slice(0, 40)}".`);
  const opts = { shadow: 'soft' };
  for (const k of TEXT) if (query[k] != null && query[k] !== '') opts[k] = String(query[k]).slice(0, 200);
  for (const k of NUMBERS) if (query[k] != null && Number.isFinite(Number(query[k]))) opts[k] = Number(query[k]);
  for (const k of FLAGS) if (query[k] != null) opts[k] = !['0', 'false', 'no'].includes(String(query[k]));
  if (query.tabs) opts.tabs = String(query.tabs).split(',').map((s) => s.trim().slice(0, 40)).filter(Boolean).slice(0, 6);
  if (opts.width) opts.width = Math.min(Math.max(opts.width, 64), 4000);
  if (meta.flexible) opts.ratio = query.ratio && query.ratio !== 'auto' ? String(query.ratio).slice(0, 20) : info.width / info.height;
  return svg(id, { ...opts, frame: undefined, src: dataURI(buf, info.type), imageWidth: info.width, imageHeight: info.height, alt: String(query.alt || '').slice(0, 200) });
}

const escape = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const notice = (message) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="120" viewBox="0 0 640 120" role="img" aria-label="${escape(message).replace(/"/g, '&quot;')}">` +
  `<rect x="1" y="1" width="638" height="118" rx="14" fill="#fff7f3" stroke="#f0703c" stroke-width="2"/>` +
  `<text x="28" y="52" font-family="system-ui,sans-serif" font-size="17" font-weight="600" fill="#1b1c20">Lunetta could not draw this frame.</text>` +
  `<text x="28" y="82" font-family="system-ui,sans-serif" font-size="15" fill="#5b5d66">${escape(message)}</text></svg>`;

export default async function handler(req, res) {
  const query = req.query || Object.fromEntries(new URL(req.url, 'https://lunetta.invalid').searchParams);
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Content-Security-Policy', "default-src 'none'; img-src data:; style-src 'unsafe-inline'");
  if (req.method && req.method !== 'GET' && req.method !== 'HEAD') {
    res.statusCode = 405;
    res.setHeader('Allow', 'GET, HEAD');
    return res.end(notice('Only GET requests are answered here.'));
  }
  try {
    if (!query.src) throw new Refusal('Add the address of a picture, like ?src=https://example.com/shot.png.');
    const out = frameFor(await fetchImage(query.src), query);
    res.statusCode = 200;
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
    res.end(out);
  } catch (err) {
    res.statusCode = err instanceof Refusal ? err.status : 500;
    res.setHeader('Cache-Control', 'no-store');
    res.end(notice(err instanceof Refusal ? err.message : 'Something went wrong while drawing the frame.'));
  }
}
