/**
 * Normalise for the open piece (#432, cells decision 017): the text written in its canonical form, offered by the code view's
 * tools and never while it is being written. cells' `normalise` promises S1 (every rewrite sounds identical); the piece's events
 * before and after are compared again here, over the whole piece, as Shorten's are, and nothing is applied where one differs.
 */
import { type CompileOptions, normalise } from '@yggi/cells';
import { soundsIdentical } from '@yggi/cells/edit';
import { compilePiece } from '../compile';

export type Normalised =
  /** The piece doesn't compile: Normalise reads a valid text. */
  | { readonly kind: 'broken' }
  /** Already canonical: the text stays as it is. */
  | { readonly kind: 'same' }
  /** A note would differ: nothing is applied. */
  | { readonly kind: 'unsafe' }
  /** The canonical text, and how many rewrites it took. */
  | { readonly kind: 'done'; readonly source: string; readonly rewrites: number };

/** `code` normalised, checked; `run` is cells' Normalise (a test gives its own). */
export function normalisePiece(code: string, options: CompileOptions = {}, run: typeof normalise = normalise): Normalised {
  if (!compilePiece(code, undefined, options.locked).ok) return { kind: 'broken' };
  const r = run(code, options);
  if (r.source === code) return { kind: 'same' };
  return soundsIdentical(code, r.source, undefined, options) ? { kind: 'done', source: r.source, rewrites: r.steps.length } : { kind: 'unsafe' };
}
