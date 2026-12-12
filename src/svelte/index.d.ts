import type { FrameId, FrameOptions, ImageOptions, Pose } from '../index.js';

export interface FrameProps extends FrameOptions, ImageOptions {
  frame?: FrameId;
  pose?: Pose;
  /** Lean toward the pointer. */
  tilt?: boolean | { max?: number; perspective?: number; reset?: boolean };
  /** Scroll a tall picture inside the screen. */
  scroll?: boolean | { speed?: number; pause?: number };
}

import type { SvelteComponent } from 'svelte';
export class Frame extends SvelteComponent<FrameProps & { class?: string }> {}
export default Frame;
