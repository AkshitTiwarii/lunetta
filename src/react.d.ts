import type { FrameId, FrameOptions, ImageOptions, Pose } from './index.js';

export interface FrameProps extends FrameOptions, ImageOptions {
  frame?: FrameId;
  pose?: Pose;
  /** Lean toward the pointer. */
  tilt?: boolean | { max?: number; perspective?: number; reset?: boolean };
  /** Scroll a tall picture inside the screen. */
  scroll?: boolean | { speed?: number; pause?: number };
}

import type { CSSProperties, ReactNode, ReactElement } from 'react';
export interface ReactFrameProps extends FrameProps {
  className?: string;
  style?: CSSProperties;
  /** Anything you put inside becomes the screen. */
  children?: ReactNode;
}
export function Frame(props: ReactFrameProps): ReactElement;
export default Frame;
