import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { positionOctave } from '@yggi/cells/inspect';
import { noteColour } from './theme';
import file from './pitch-colour.vectors.json';

describe('colouring rule: 0 … 12 (C4 – C5) the natural range; other octaves lighter above, darker below', () => {
  const r = compilePiece('&g map=edo(12) 0\n&t over=&g 0');
  it('octaves on the grid: 0 … 12 natural, then −1 below, 1 above', () => {
    // (the usual grid: twelve to the octave)
    expect([0, 7, 12, 13, 24, -1, -12, -13].map((p) => positionOctave(r, 'chromatic', p))).toEqual([0, 0, 0, 1, 2, -1, -1, -2]);
  });
  it('is the hub’s pitch-colour contract, version 2: every whole note’s vector, within a step a channel', () => {
    const channels = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const notes = file.vectors.filter((v) => Number.isInteger(v.midi));
    const missed = notes.filter((v) => {
      const got = channels(noteColour(v.pc * 30, false, v.octave));
      return channels(v.hex).some((c, i) => Math.abs(c - got[i]!) > 1);
    });
    expect([file.contract, file.version, notes.length]).toEqual(['pitch-colour', 2, 128]);
    expect(missed.map((v) => v.midi)).toEqual([]);
  });
  it('lighter an octave above the natural range, darker below; a dim note darker', () => {
    const light = (c: string) => {
      const [r, g, b] = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
      return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
    };
    expect(light(noteColour(0, false, 1))).toBeGreaterThan(light(noteColour(0)));
    expect(light(noteColour(0, false, -1))).toBeLessThan(light(noteColour(0)));
    expect(light(noteColour(0, true))).toBeLessThan(light(noteColour(0)));
  });
});
