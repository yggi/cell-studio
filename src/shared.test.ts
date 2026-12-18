// A text carried in the address (#761): read as cells' docs site writes it, and a part that isn't one read as none.
import { describe, expect, it } from 'vitest';
import { decodeShared, sharedPart } from './shared';

/** The writing half, as cells' site/share.ts writes it. */
async function encode(text: string): Promise<string> {
  const stream = new Blob([new TextEncoder().encode(text) as BlobPart]).stream().pipeThrough(new CompressionStream('deflate-raw'));
  const bytes = new Uint8Array(await new Response(stream).arrayBuffer());
  return btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
}

describe('a text in the address', () => {
  it('reads a text as the docs site writes it', async () => {
    const text = '&tune step=8n 0 2 4 7 # ä ♭\n&out map=sample [&tune * &(s=tri loop=C4) * .5]';
    const part = sharedPart(`#cells=${await encode(text)}`);
    expect(part).not.toBeNull();
    expect(await decodeShared(part!)).toBe(text);
  });

  // The docs site's own link for `&a loop=A4`, as yggi/cells site/share.ts wrote it (2026-12-18).
  it('reads the docs site’s own link', async () => {
    expect(await decodeShared('U0tUyMnPL7B1NAEA')).toBe('&a loop=A4');
  });

  it('reads no other address, and a part that is not a text as none', async () => {
    expect(sharedPart('')).toBeNull();
    expect(sharedPart('#margin')).toBeNull();
    expect(await decodeShared('not-a-text')).toBeNull();
  });
});
