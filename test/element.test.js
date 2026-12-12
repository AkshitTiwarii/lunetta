import test from 'node:test';
import assert from 'node:assert/strict';
import { Window } from 'happy-dom';

test('the custom element draws a frame, reacts to attributes and takes slotted content', async () => {
  const window = new Window();
  for (const k of ['HTMLElement', 'customElements', 'document']) globalThis[k] = window[k];
  const { LunettaFrame } = await import('../src/element.js');
  assert.equal(window.customElements.get('lunetta-frame'), LunettaFrame);

  const el = window.document.createElement('lunetta-frame');
  el.setAttribute('frame', 'laptop');
  el.setAttribute('src', 'shot.png');
  el.setAttribute('alt', 'Home');
  window.document.body.appendChild(el);
  let inner = el.shadowRoot.innerHTML;
  assert.ok(inner.includes('<svg'));
  assert.ok(inner.includes('src="shot.png"'));
  const wide = /aspect-ratio:\s?([\d.]+)/.exec(inner)[1];

  el.setAttribute('frame', 'phone');
  inner = el.shadowRoot.innerHTML;
  assert.notEqual(/aspect-ratio:\s?([\d.]+)/.exec(inner)[1], wide);

  el.removeAttribute('src');
  assert.ok(el.shadowRoot.innerHTML.includes('<slot>'));

  el.setAttribute('frame', 'browser');
  el.setAttribute('tabs', 'Docs, Pricing');
  el.setAttribute('url', 'lunetta.dev');
  inner = el.shadowRoot.innerHTML;
  assert.ok(inner.includes('lunetta.dev'));

  el.setAttribute('frame', 'not-a-frame');
  assert.ok(el.shadowRoot.innerHTML.includes('<svg'), 'falls back instead of going blank');
  el.remove();
  await window.happyDOM.close();
});
