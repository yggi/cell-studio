import { describe, expect, it } from 'vitest';
import { RUNGS } from '@yggi/cell-ui/web';
import { dprAt, FEWER, glassAt, PLAIN, thinned } from './rungs';

describe('what a live view gives up on the ladder', () => {
  it('names cell-ui’s rungs, so a renamed rung fails here', () => {
    expect([FEWER, PLAIN]).toEqual([2, 3]);
    expect(RUNGS).toHaveLength(5);
  });

  it('draws a canvas at the device’s pixels until rung 2, then at one a CSS pixel', () => {
    expect([0, 1, 2, 3, 4].map((r) => dprAt(r, 2))).toEqual([2, 2, 1, 1, 1]);
    expect(dprAt(2, 0.75)).toBe(0.75); // (a screen under one pixel isn't raised)
  });

  it('thins a trace to every other point from rung 2, keeping its end', () => {
    const pts = [0, 1, 2, 3, 4, 5, 6, 7];
    expect(thinned(pts, 1)).toBe(pts);
    expect(thinned(pts, 2)).toEqual([0, 2, 4, 6, 7]);
    expect(thinned([0, 1, 2], 3)).toEqual([0, 1, 2]);
  });

  it('keeps the glass until rung 3', () => {
    expect([0, 1, 2, 3, 4].map(glassAt)).toEqual([true, true, true, false, false]);
  });
});
