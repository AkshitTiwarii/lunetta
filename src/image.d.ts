export function probe(bytes: Uint8Array | ArrayBuffer): { type: string | null; width?: number; height?: number };
export function dataURI(bytes: Uint8Array | ArrayBuffer, type: string): string;
