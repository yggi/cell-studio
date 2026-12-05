import { describe, expect, it } from 'vitest';
import { EXAMPLES, normalise } from '@yggi/cells';
import { soundsIdentical } from '@yggi/cells/edit';
import { resolveNow } from '../compile';
import { normalisePiece } from './normalisePiece';

const options = { resolve: resolveNow };
/** A piece written with Strudel's name for a parameter, `cutoff=` for `lpf=` (cells' canonical.md): a duplicate spelling Normalise converges. */
const DUPLICATE = '&bar scan(1 1 1 1) step=120bpm\n&a step=4n 0 2 4\n&v s=saw loop=C4 cutoff=800\n&out loop=SAMPLE_RATE map=sample [&a * &v]\n';

describe('Normalise on the open piece (#432)', () => {
  it('writes a duplicate spelling in the canonical one, the events alike', () => {
    const r = normalisePiece(DUPLICATE, options);
    expect(r.kind).toBe('done');
    if (r.kind !== 'done') return;
    expect(r.source).toMatch(/lpf=800/);
    expect(r.source).not.toMatch(/cutoff=/);
    expect(r.rewrites).toBeGreaterThan(0);
    expect(soundsIdentical(DUPLICATE, r.source, undefined, options)).toBe(true);
  });

  it('says nothing changed for a piece already canonical, and leaves its text', () => {
    for (const key of ['pop', 'funk', 'metronome'] as const) expect(normalisePiece(EXAMPLES[key].source, options), key).toEqual({ kind: 'same' });
  });

  it('applies nothing where a note would differ: a Normalise that changes one', () => {
    const lies: typeof normalise = (source) => ({ source: source.replace('0 2 4', '0 2 5'), steps: ['a rewrite that moves a note'] });
    expect(normalisePiece(DUPLICATE, options, lies)).toEqual({ kind: 'unsafe' });
  });

  it('reads a piece that compiles only', () => {
    expect(normalisePiece('&a step=4n 0 2 nonsense(', options)).toEqual({ kind: 'broken' });
  });

  it('keeps every example as it is or as it sounds: none broken, none unsafe', () => {
    for (const [key, e] of Object.entries(EXAMPLES)) expect(['same', 'done'], key).toContain(normalisePiece(e.source, options).kind);
  });
});
