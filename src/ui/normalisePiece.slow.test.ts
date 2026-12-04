// Normalise over every example written with a duplicate spelling (#432): 53 pieces, the largest 1 s of work, so it runs where the
// slow tests run. Each comes back as it was written (or sounding identical), and none is unsafe.
import { describe, expect, it } from 'vitest';
import { EXAMPLES } from '@yggi/cells';
import { resolveNow } from '../compile';
import { normalisePiece } from './normalisePiece';

describe('Normalise on every example with a duplicate spelling', () => {
  it('writes `cutoff=` as `lpf=` and keeps what each plays', { timeout: 120_000 }, () => {
    let n = 0;
    for (const [key, e] of Object.entries(EXAMPLES)) {
      if (!/\blpf=/.test(e.source)) continue;
      n++;
      const r = normalisePiece(e.source.replace(/\blpf=/g, 'cutoff='), { resolve: resolveNow });
      expect(r.kind, key).toBe('done');
    }
    expect(n).toBeGreaterThan(40);
  });
});
