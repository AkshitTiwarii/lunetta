import test from 'node:test';
import assert from 'node:assert/strict';
import { svg, html, layers, list, families, scene, finishes, layoutNames, ratioOf, build } from '../src/index.js';
import { probe } from '../src/image.js';

const PIXEL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
const balanced = (s) => {
  const stack = [];
  for (const m of s.matchAll(/<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|[^>"])*)>/g)) {
    if (m[1]) { if (stack.pop() !== m[2]) return false; }
    else if (!m[3].endsWith('/')) stack.push(m[2]);
  }
  return stack.length === 0;
};

test('the catalogue is large and every id is unique', () => {
  const all = list();
  assert.ok(all.length >= 80, `only ${all.length} frames`);
  assert.equal(new Set(all.map((f) => f.id)).size, all.length);
  for (const fam of ['phone', 'tablet', 'laptop', 'display', 'wearable', 'gadget', 'browser', 'window', 'print']) assert.ok(families().includes(fam), fam);
  for (const f of all) assert.ok(f.name && f.family && Array.isArray(f.tags), f.id);
  assert.equal(new Set(all.map((f) => f.name)).size, all.length, 'two frames share a name');
  for (const f of all) assert.match(f.id, /^[a-z0-9-]+$/);
});

test('every frame renders in every finish with the screen inside the frame', () => {
  for (const f of list()) {
    for (const finish of finishes) {
      const L = layers(f.id, { finish, shadow: 'soft' });
      assert.ok(L.width > 0 && L.height > 0, f.id);
      const s = L.screen;
      assert.ok(s.x >= -0.01 && s.y >= -0.01 && s.x + s.w <= L.width + 0.01 && s.y + s.h <= L.height + 0.01, `${f.id} screen leaves the frame`);
      const out = svg(f.id, { finish, src: PIXEL, shadow: 'float', background: 'moon' });
      assert.ok(out.startsWith('<svg xmlns="http://www.w3.org/2000/svg"'), f.id);
      assert.ok(!/NaN|undefined|Infinity/.test(out), `${f.id} ${finish} has a bad number`);
      assert.ok(balanced(out), `${f.id} ${finish} has unbalanced tags`);
    }
  }
});

test('landscape swaps the sides of rotatable frames only', () => {
  const a = layers('phone'), b = layers('phone', { landscape: true });
  assert.equal(a.width, b.height);
  assert.equal(a.height, b.width);
  assert.ok(b.screen.w > b.screen.h);
  const c = layers('laptop'), d = layers('laptop', { landscape: true });
  assert.equal(c.width, d.width);
});

test('flexible frames follow the ratio', () => {
  for (const f of list().filter((x) => x.flexible)) {
    const s = build(f.id, { ratio: '2/1' }).screen;
    assert.ok(Math.abs(s.w / s.h - 2) < 0.01, `${f.id} gave ${s.w / s.h}`);
  }
  assert.equal(ratioOf('16:9', 1), 16 / 9);
  assert.equal(ratioOf('1280x800', 1), 1.6);
  assert.equal(ratioOf(undefined, 1.5), 1.5);
});

test('the same options give the same markup, and different options give different ids', () => {
  assert.equal(html('phone', { color: 'gold' }), html('phone', { color: 'gold' }));
  assert.notEqual(layers('phone', { color: 'gold' }).uid, layers('phone', { color: 'silver' }).uid);
});

test('html output holds the picture and escapes what it is given', () => {
  const out = html('browser', { src: 'shot.png', alt: 'A "quoted" <alt>', url: '<script>alert(1)</script>' });
  assert.ok(out.includes('src="shot.png"'));
  assert.ok(!out.includes('<script>'));
  assert.ok(out.includes('&lt;script&gt;'.slice(0, 8)));
  assert.ok(out.includes('alt="A &quot;quoted&quot; &lt;alt&gt;"'));
});

test('an unknown frame explains what to do', () => {
  assert.throws(() => svg('nope'), /there is no frame called "nope"/);
});

test('scroll animates only when the picture is taller than the screen', () => {
  const tall = svg('phone', { src: PIXEL, scroll: true, imageWidth: 400, imageHeight: 4000 });
  const short = svg('phone', { src: PIXEL, scroll: true, imageWidth: 400, imageHeight: 300 });
  assert.ok(tall.includes('<animate'));
  assert.ok(!short.includes('<animate'));
});

test('every scene layout renders', () => {
  for (const name of layoutNames) {
    const out = scene(name, { src: [PIXEL], background: 'dusk' });
    assert.ok(balanced(out), name);
    assert.ok(!/NaN|undefined/.test(out), name);
  }
});

test('probe reads image sizes', () => {
  const png = Buffer.from(PIXEL.split(',')[1], 'base64');
  assert.deepEqual(probe(png), { type: 'image/png', width: 1, height: 1 });
  assert.deepEqual(probe(Buffer.from('GIF89a\x02\x00\x03\x00', 'latin1')), { type: 'image/gif', width: 2, height: 3 });
  assert.deepEqual(probe(Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 30"></svg>')), { type: 'image/svg+xml', width: 40, height: 30 });
  assert.equal(probe(Buffer.from('hello')).type, null);
});
