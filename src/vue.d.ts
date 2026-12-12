import type { FrameId, FrameOptions, ImageOptions, Pose } from './index.js';

export interface FrameProps extends FrameOptions, ImageOptions {
  frame?: FrameId;
  pose?: Pose;
  /** Lean toward the pointer. */
  tilt?: boolean | { max?: number; perspective?: number; reset?: boolean };
  /** Scroll a tall picture inside the screen. */
  scroll?: boolean | { speed?: number; pause?: number };
}

import type { DefineComponent } from 'vue';
export const Frame: DefineComponent<FrameProps>;
export default Frame;
