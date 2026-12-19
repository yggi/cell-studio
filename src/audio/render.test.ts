import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { codeShifts } from '@yggi/cells';
import { blockLevels, loudness, renderLength, renderPiece, sampleHash } from './render';

describe('a drone (decision 028) offline', () => {
  it('a piece that is only a drone renders a minute, as any piece that never comes round', () => {
    expect(renderLength(compilePiece('&a loop=A4'))).toBe(60);
    // (beside a melody, the melody's cycle)
    expect(renderLength(compilePiece('&a loop=A4\n&t step=2 0 4 7\n&v s=tri loop=C4\n&m [&t * &v]'))).toBe(1.5);
  });
});

describe('a render, measured', () => {
  const r = compilePiece('&bar meter("4/4") step=120bpm\n&tune step=8n 0 3 7 10\n&v s=saw loop=C2\n&out map=sample [&tune * &v * .4]');
  const sound = renderPiece(r, codeShifts(r), 1);
  it('is cells’ render: the seconds asked and what rings after, at 44.1 kHz, heard', () => {
    expect(sound.sampleRate).toBe(44100);
    expect(sound.channels[0]!.length).toBeGreaterThan(44100);
    const l = loudness(sound);
    expect(l.peak).toBeLessThan(0);
    expect(l.rms).toBeGreaterThan(-60);
    expect(l.clipped).toBe(0);
  });
  it('repeats to the last bit, and a muted voice is silent', () => {
    expect(sampleHash(renderPiece(r, codeShifts(r), 1))).toBe(sampleHash(sound));
    expect(loudness(renderPiece(r, codeShifts(r), 1, new Set(['cell:v']))).rms).toBe(-Infinity);
  });
  it('levels block by block, over every channel', () => {
    const s = { sampleRate: 4, channels: [Float32Array.of(1, 1, 0, 0, 1), Float32Array.of(1, 1, 0, 0, 1)] };
    expect(blockLevels(s, 2)).toEqual([1, 0, 1]);
    expect(loudness(s)).toEqual({ rms: 20 * Math.log10(Math.sqrt(0.6)), peak: 0, clipped: 6 });
  });
});
