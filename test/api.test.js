import test from 'node:test';
import assert from 'node:assert/strict';
import handler, { isPrivate, checkURL, frameFor, fetchImage, Refusal } from '../api/frame.js';

const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

test('private and reserved addresses are recognised', () => {
  for (const ip of ['127.0.0.1', '10.1.2.3', '172.16.0.1', '172.31.255.255', '192.168.1.1', '169.254.169.254', '100.64.0.1', '0.0.0.0', '224.0.0.1', '::1', '::', 'fd00::1', 'fe80::1', '::ffff:127.0.0.1', '::ffff:10.0.0.1', 'not-an-ip'])
    assert.equal(isPrivate(ip), true, ip);
  for (const ip of ['8.8.8.8', '1.1.1.1', '172.32.0.1', '151.101.1.69', '2606:4700:4700::1111']) assert.equal(isPrivate(ip), false, ip);
});

test('only plain public https addresses pass', async () => {
  for (const bad of ['', 'shot.png', 'http://example.com/a.png', 'ftp://example.com/a.png', 'https://localhost/a.png', 'https://127.0.0.1/a.png', 'https://[::1]/a.png', 'https://user:pw@example.com/a.png', 'https://example.com:8443/a.png', 'https://169.254.169.254/latest/meta-data', 'file:///etc/passwd', 'https://intranet/a.png'])
    assert.throws(() => checkURL(bad), Refusal, bad);
  assert.equal(checkURL('https://example.com/a.png').hostname, 'example.com');
  await assert.rejects(fetchImage('https://127.0.0.1/a.png'), Refusal);
});

test('a picture and a query become a framed SVG', () => {
  const out = frameFor(png, { frame: 'browser', url: 'example.com', background: 'moon', width: '99999' });
  assert.ok(out.startsWith('<svg'));
  assert.ok(out.includes('data:image/png;base64,'));
  assert.ok(out.includes('width="4000"'));
  assert.throws(() => frameFor(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"/>'), {}), /PNG, JPEG, WebP or GIF/);
  assert.throws(() => frameFor(png, { frame: 'nope' }), /no frame called/);
  assert.ok(!frameFor(png, { frame: 'browser', url: '"><script>alert(1)</script>' }).includes('<script>'));
});

test('the handler answers with an SVG even when it refuses', async () => {
  const call = async (url, method = 'GET') => {
    const res = { headers: {}, setHeader(k, v) { this.headers[k] = v; }, end(body) { this.body = body; } };
    await handler({ url, method }, res);
    return res;
  };
  const none = await call('/api/frame');
  assert.equal(none.statusCode, 400);
  assert.ok(none.body.startsWith('<svg'));
  assert.equal(none.headers['Content-Type'], 'image/svg+xml; charset=utf-8');
  const local = await call('/api/frame?src=https://localhost/a.png');
  assert.equal(local.statusCode, 400);
  assert.match(local.body, /private address/);
  assert.equal((await call('/api/frame?src=https://example.com/a.png', 'POST')).statusCode, 405);
});
