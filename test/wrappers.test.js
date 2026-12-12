import test from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createSSRApp, h } from 'vue';
import { renderToString } from 'vue/server-renderer';
import { html } from '../src/index.js';
import { Frame as ReactFrame } from '../src/react.js';
import { Frame as VueFrame } from '../src/vue.js';

test('the React component renders the frame, the picture and children', () => {
  const a = renderToStaticMarkup(createElement(ReactFrame, { frame: 'laptop', src: 'shot.png', alt: 'Home', color: 'silver' }));
  assert.ok(a.includes('data-frame="laptop"'));
  assert.ok(a.includes('<img src="shot.png" alt="Home"'));
  assert.ok(a.includes('<svg'));
  const b = renderToStaticMarkup(createElement(ReactFrame, { frame: 'browser', url: 'lunetta.dev' }, createElement('p', null, 'Live content')));
  assert.ok(b.includes('<p>Live content</p>'));
  assert.ok(b.includes('lunetta.dev'));
});

test('the Vue component renders the frame, the picture and the slot', async () => {
  const a = await renderToString(createSSRApp({ render: () => h(VueFrame, { frame: 'tablet', src: 'shot.png', alt: 'Home', landscape: true }) }));
  assert.ok(a.includes('data-frame="tablet"'));
  assert.ok(a.includes('src="shot.png"'));
  const b = await renderToString(createSSRApp({ render: () => h(VueFrame, { frame: 'watch' }, () => h('p', 'Live content')) }));
  assert.ok(b.includes('<p>Live content</p>'));
});

test('the Svelte component compiles and renders on the server', async () => {
  const { compile } = await import('svelte/compiler');
  const { readFileSync, writeFileSync, mkdtempSync } = await import('node:fs');
  const { join, dirname } = await import('node:path');
  const { fileURLToPath, pathToFileURL } = await import('node:url');
  const here = dirname(fileURLToPath(import.meta.url));
  const file = join(here, '../src/svelte/Frame.svelte');
  const out = compile(readFileSync(file, 'utf8'), { generate: 'server', filename: file });
  assert.equal(out.warnings.filter((w) => !/slot|deprecated|a11y/i.test(w.code)).length, 0);
  const dir = mkdtempSync(join(here, '.tmp-'));
  const mod = join(dir, 'Frame.js');
  writeFileSync(mod, out.js.code.replaceAll("'../", "'../../src/"));
  try {
    const { default: Frame } = await import(pathToFileURL(mod).href);
    const { render } = await import('svelte/server');
    const res = render(Frame, { props: { frame: 'phone', src: 'shot.png', alt: 'Home', color: 'gold' } });
    assert.ok(res.body.includes('data-frame="phone"'));
    assert.ok(res.body.includes('src="shot.png"'));
  } finally {
    (await import('node:fs')).rmSync(dir, { recursive: true, force: true });
  }
});

test('wrappers and the html string agree on the frame geometry', () => {
  const a = renderToStaticMarkup(createElement(ReactFrame, { frame: 'phone' }));
  const b = html('phone');
  const ratio = (s) => /aspect-ratio:\s?([\d./ ]+)/.exec(s)[1].replace(/\s/g, '');
  assert.equal(ratio(a), ratio(b));
});
