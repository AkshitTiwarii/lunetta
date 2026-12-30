/*! lunetta v0.1.1 | MIT License | https://akshittiwari.cv */
// import { Frame } from 'lunetta/react'
import { createElement as h, useEffect, useMemo, useRef } from 'react';
import { layers, styles, poseCSS } from './render.js';
import { pick, styleObject } from './options.js';
import { tilt as addTilt, autoScroll } from './behaviors.js';

export function Frame(props) {
  const { frame = 'phone', src, alt = '', fit = 'cover', position = 'top', pose, tilt, scroll, className, style, children } = props;
  const opts = pick(props);
  const key = `${frame}|${JSON.stringify(opts)}`;
  const L = useMemo(() => layers(frame, opts), [key]); // eslint-disable-line react-hooks/exhaustive-deps
  const st = useMemo(() => styles(L), [L]);
  const root = useRef(null), screen = useRef(null);

  useEffect(() => (tilt ? addTilt(root.current, typeof tilt === 'object' ? tilt : undefined) : undefined), [tilt, key]);
  useEffect(() => (scroll ? autoScroll(screen.current, typeof scroll === 'object' ? scroll : undefined) : undefined), [scroll, src, key]);

  const transform = poseCSS(pose);
  return h(
    'span',
    { ref: root, className: className ? `lunetta ${className}` : 'lunetta', 'data-frame': L.id, style: { ...styleObject(st.root), ...(transform ? { transform } : null), ...style } },
    h('span', { style: styleObject(st.layer), dangerouslySetInnerHTML: { __html: L.under } }),
    h(
      'span',
      { ref: screen, className: 'lunetta-screen', style: styleObject(st.screen) },
      children ?? (src ? h('img', { src, alt, style: styleObject(st.image(fit, position)) }) : null),
    ),
    L.over ? h('span', { style: styleObject(st.layer), dangerouslySetInnerHTML: { __html: L.over } }) : null,
  );
}

export default Frame;
