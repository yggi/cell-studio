/**
 * A text carried in the address (#761): `#cells=` and the text, its UTF-8 deflated (`deflate-raw`) and written in
 * base64url, as cells' docs site writes a block's link to open in Cell studio (yggi/cells decision 137 §12). Lifted
 * from yggi/cells site/share.ts @ 7684721 (the reading half).
 */

/** The address's part that carries a text, or null where it carries none. */
export function sharedPart(hash: string): string | null {
  return /^#cells=([A-Za-z0-9_-]+)$/.exec(hash)?.[1] ?? null;
}

const fromBase64url = (text: string) => Uint8Array.from(atob(text.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));

/** A part's text; null where it isn't one. */
export async function decodeShared(part: string): Promise<string | null> {
  try {
    const stream = new Blob([fromBase64url(part) as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
    return new TextDecoder('utf-8', { fatal: true }).decode(await new Response(stream).arrayBuffer());
  } catch {
    return null;
  }
}
