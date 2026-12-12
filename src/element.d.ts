export class LunettaFrame extends HTMLElement {
  render(): void;
}
/** Registers the element. It is already registered as lunetta-frame when this module loads. */
export function define(tag?: string): string;
declare global {
  interface HTMLElementTagNameMap {
    'lunetta-frame': LunettaFrame;
  }
}
