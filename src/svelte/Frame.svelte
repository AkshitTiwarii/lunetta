<script>
  import { onDestroy } from 'svelte';
  import { layers, styles, poseCSS } from '../render.js';
  import { pick } from '../options.js';
  import { tilt as addTilt, autoScroll } from '../behaviors.js';

  export let frame = 'phone';
  export let src = undefined;
  export let alt = '';
  export let fit = 'cover';
  export let position = 'top';
  export let pose = undefined;
  export let tilt = false;
  export let scroll = false;

  let root;
  let screen;
  let stops = [];

  $: L = layers(frame, pick($$props));
  $: st = styles(L);
  $: transform = poseCSS(pose);
  $: if (root && screen) {
    stops.forEach((f) => f());
    stops = [];
    void L; void src;
    if (tilt) stops.push(addTilt(root, typeof tilt === 'object' ? tilt : undefined));
    if (scroll) stops.push(autoScroll(screen, typeof scroll === 'object' ? scroll : undefined));
  }

  onDestroy(() => stops.forEach((f) => f()));
</script>

<span bind:this={root} class="lunetta {$$props.class || ''}" data-frame={L.id} style="{st.root}{transform ? `transform:${transform};` : ''}">
  <span style={st.layer}>{@html L.under}</span>
  <span bind:this={screen} class="lunetta-screen" style={st.screen}>
    <slot>
      {#if src}<img {src} {alt} style={st.image(fit, position)} />{/if}
    </slot>
  </span>
  {#if L.over}<span style={st.layer}>{@html L.over}</span>{/if}
</span>
