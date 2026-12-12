/** Leans the element toward the pointer. Returns a function that removes the effect. */
export function tilt(el: HTMLElement, options?: { max?: number; perspective?: number; reset?: boolean }): () => void;
/** Scrolls a tall picture inside a frame screen. Returns a function that stops it. */
export function autoScroll(screen: HTMLElement, options?: { speed?: number; pause?: number }): () => void;
