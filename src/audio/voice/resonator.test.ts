import { describe, expect, it } from 'vitest';
import type { ResolvedCell } from '@yggi/cells';
import { bodyTunings, resonanceIn } from './resonator';

/** A resonator's cell as the tunings read it: its pitch and its exciters. */
const cell = (freq: number, exciters?: { shift: number; params: Record<string, string | number> }[]) => ({ freq, exciters }) as unknown as ResolvedCell;

describe('where a resonator rings, from its cell alone (what cells live player taps are read at, #755)', () => {
  it("tunes each exciter by its shift and its modes by its body's ratios, a spring with none, an exciter's own body over the cell's", () => {
    const t = bodyTunings(
      cell(220, [
        { shift: 0, params: {} },
        { shift: 12, params: { body: 'spring' } },
        { shift: -12, params: { body: 'fork' } },
      ]),
      'bar',
    );
    expect(t.map((b) => b.f)).toEqual([220, 440, 110]);
    expect(t[0]!.modes.map((f) => Math.round(f))).toEqual([220, 606, 1189, 1965]);
    expect(t[1]!.modes).toEqual([]);
    expect(t[2]!.modes.map((f) => Math.round(f))).toEqual([110, 690]);
  });

  it('plays 440 Hz with one exciter where the cell says neither, and leaves out a mode past 18 kHz', () => {
    expect(bodyTunings(cell(0), 'fork')).toEqual([{ f: 440, modes: [440, 440 * 6.27] }]);
    expect(bodyTunings(cell(2000), 'tine')[0]!.modes).toEqual([2000, 2000 * 5.93]);
  });

  it('reads each mode and exciter off a spectrum at its frequency: −30 dB is 1, −90 dB and below 0, the loudest of its bodies', () => {
    const db = new Float32Array(1000).fill(-120);
    db[100] = -30; // (100 Hz a bin: 10 kHz)
    db[20] = -60;
    const bodies = [
      { f: 10_000, modes: [2000, 10_000] },
      { f: 2000, modes: [2000] },
    ];
    expect(resonanceIn(db, 100, bodies)).toEqual({ modes: [0.5, 1], exciters: [1, 0.5] });
  });
});
