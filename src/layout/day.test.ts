/**
 * The day of a law, read from its fills: `fiveto12`'s, exactly as its own `dayLaw` gave it (cells v0.33.0, written
 * here as numbers), the same for the law run anywhere that answers its fills alike.
 */
import { describe, expect, it } from 'vitest';
import { EXAMPLES } from '@yggi/cells';
import { lawAt } from '@yggi/cells/inspect';
import { NOTE_NAMES } from '@yggi/cells/library';
import { compilePiece } from '../compile';
import { dayOf } from './day';

const law = lawAt(compilePiece(EXAMPLES.fiveto12.source), 'day')!;

describe('a day’s law from its fills', () => {
  it('fiveto12’s day: what its dayLaw gave, number for number', () => {
    const day = dayOf(law)!;
    expect(day.start).toBe(42900);
    expect(day.blockSeconds).toBeCloseTo(7200, 9);
    expect(day.keySeconds).toBeCloseTo(600, 9);
    expect(day.modeNames).toEqual(['Ionian', 'Dorian', 'Phrygian', 'Lydian', 'Mixolydian', 'Aeolian', 'Locrian']);
    expect(day.blockNames).toEqual([
      'the false zenith',
      'the first shadow',
      'twilight',
      'evening',
      'late night',
      'the nadir',
      'the spark',
      'deep morning',
      'dawn',
      'morning',
      'mid-morning',
      'the earned zenith',
    ]);
    expect(day.blocks.map((b) => b.mode)).toEqual([0, 4, 1, 5, 2, 6, 2, 5, 1, 4, 0, 3]);
    // (Lydian 1 … Locrian 0, in sixths)
    expect(day.blocks.map((b) => b.brightness * 6)).toEqual([5, 4, 3, 2, 1, 0, 1, 2, 3, 4, 5, 6]);
    expect(day.tonics).toEqual([
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 7, 2, 9, 4, 11, 6, 1, 8, 3, 10, 5],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
      [0, 5, 10, 3, 8, 1, 6, 11, 4, 9, 2, 7],
    ]);
    expect(day.noteNames).toEqual([...NOTE_NAMES]);
  });

  it('none for no law, for a law with no mode, tonic and block, and for one that refuses or answers what isn’t a mode', () => {
    expect(dayOf(null)).toBeNull();
    expect(dayOf({ ...law, fills: { notes: { lap: 12 } } })).toBeNull();
    expect(dayOf({ ...law, fill: (name, lap, args) => (name === 'tonic' && lap === 5 ? { refused: 'no' } : law.fill(name, lap, args)) })).toBeNull();
    expect(dayOf({ ...law, fill: (name, lap, args) => (name === 'mode' ? 'bebop' : law.fill(name, lap, args)) })).toBeNull();
  });
});
