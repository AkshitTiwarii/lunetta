/*! lunetta v0.1.1 | MIT License | https://akshittiwari.cv */
// <lunetta-frame frame="phone" src="shot.png"></lunetta-frame>
// Works in plain HTML and in any framework. Put anything inside it to use that as the screen.
import { layers, styles, poseCSS } from './render.js';
import { OPTION_KEYS } from './options.js';
import { tilt, autoScroll } from './behaviors.js';

const BOOL = new Set(['landscape', 'glare']);
const OWN = ['frame', 'src', 'alt', 'fit', 'position', 'pose', 'tilt', 'scroll'];
const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class LunettaFrame extends Base {
  static get observedAttributes() {
    return [...OWN, ...OPTION_KEYS];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._stop = [];
  }

  connectedCallback() {
    this.render();
  }

  disconnectedCallback() {
    this._stop.forEach((f) => f());
    this._stop = [];
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  get options() {
    const o = {};
    for (const k of OPTION_KEYS) {
      if (!this.hasAttribute(k)) continue;
      const v = this.getAttribute(k);
      o[k] = BOOL.has(k) ? v !== 'false' : k === 'tabs' ? v.split(',').map((s) => s.trim()).filter(Boolean) : v;
    }
    return o;
  }

  render() {
    this._stop.forEach((f) => f());
    this._stop = [];
    let L;
    try {
      L = layers(this.getAttribute('frame') || 'phone', this.options);
    } catch (err) {
      console.warn(err.message);
      L = layers('phone', this.options);
    }
    const st = styles(L);
    const pose = poseCSS(this.getAttribute('pose'));
    const src = this.getAttribute('src');
    const fit = this.getAttribute('fit') || 'cover', pos = this.getAttribute('position') || 'top';
    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    this.shadowRoot.innerHTML =
      `<style>:host{display:block}:host([hidden]){display:none}` +
      `::slotted(img),::slotted(video),::slotted(canvas),::slotted(iframe){display:block;width:100%;height:100%;border:0;object-fit:${fit};object-position:${pos}}</style>` +
      `<span part="frame" style="${st.root}${pose ? `transform:${pose};` : ''}">` +
      `<span style="${st.layer}">${L.under}</span>` +
      `<span part="screen" style="${st.screen}">${src ? `<img src="${esc(src)}" alt="${esc(this.getAttribute('alt') || '')}" style="${st.image(fit, pos)}">` : '<slot></slot>'}</span>` +
      (L.over ? `<span style="${st.layer}">${L.over}</span>` : '') +
      `</span>`;
    const root = this.shadowRoot.querySelector('[part=frame]');
    if (this.hasAttribute('tilt')) this._stop.push(tilt(root));
    if (this.hasAttribute('scroll') && src) this._stop.push(autoScroll(this.shadowRoot.querySelector('[part=screen]')));
  }
}

export function define(tag = 'lunetta-frame') {
  if (typeof customElements !== 'undefined' && !customElements.get(tag)) customElements.define(tag, LunettaFrame);
  return tag;
}

define();
