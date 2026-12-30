/*! lunetta v0.1.1 | MIT License | https://akshittiwari.cv */
// import { Frame } from 'lunetta/vue'
import { defineComponent, h, computed, ref, watchEffect, onBeforeUnmount } from 'vue';
import { layers, styles, poseCSS } from './render.js';
import { OPTION_KEYS, pick } from './options.js';
import { tilt as addTilt, autoScroll } from './behaviors.js';

const optionProps = Object.fromEntries(OPTION_KEYS.map((k) => [k, { type: [String, Number, Boolean, Array], default: undefined }]));

export const Frame = defineComponent({
  name: 'LunettaFrame',
  props: {
    frame: { type: String, default: 'phone' },
    src: String,
    alt: { type: String, default: '' },
    fit: { type: String, default: 'cover' },
    position: { type: String, default: 'top' },
    pose: [String, Object],
    tilt: [Boolean, Object],
    scroll: [Boolean, Object],
    ...optionProps,
  },
  setup(props, { slots }) {
    const L = computed(() => layers(props.frame, pick(props)));
    const st = computed(() => styles(L.value));
    const root = ref(null), screen = ref(null);
    let stops = [];
    const clear = () => { stops.forEach((f) => f()); stops = []; };
    if (typeof window !== 'undefined') {
      watchEffect(() => {
        clear();
        void L.value; void props.src;
        if (props.tilt && root.value) stops.push(addTilt(root.value, typeof props.tilt === 'object' ? props.tilt : undefined));
        if (props.scroll && screen.value) stops.push(autoScroll(screen.value, typeof props.scroll === 'object' ? props.scroll : undefined));
      }, { flush: 'post' });
      onBeforeUnmount(clear);
    }
    return () => {
      const transform = poseCSS(props.pose);
      return h('span', { ref: root, class: 'lunetta', 'data-frame': L.value.id, style: st.value.root + (transform ? `transform:${transform};` : '') }, [
        h('span', { style: st.value.layer, innerHTML: L.value.under }),
        h('span', { ref: screen, class: 'lunetta-screen', style: st.value.screen },
          slots.default ? slots.default() : props.src ? [h('img', { src: props.src, alt: props.alt, style: st.value.image(props.fit, props.position) })] : []),
        L.value.over ? h('span', { style: st.value.layer, innerHTML: L.value.over }) : null,
      ]);
    };
  },
});

export default Frame;
