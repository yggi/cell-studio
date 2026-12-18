import { describe, expect, it } from 'vitest';
import type { FreeSpec } from '@yggi/cells';
import { EXAMPLES } from '@yggi/cells';
import { controlsOf } from '@yggi/cells/edit';
import { compilePiece } from '../compile';
import { controlOf, freeAmount, freeValue } from './free';

const span = { line: 1, col: 1, len: 1 };
const free = (o: Partial<FreeSpec>): FreeSpec => ({ key: 'param', value: 0, unit: '', lo: 0, hi: 1, span, ...o });

describe('a free() value in words', () => {
  it('writes the number with its unit, short beside a key that says bpm', () => {
    const tempo = free({ key: 'step', unit: 'bpm', value: 90.4, lo: 40, hi: 200 });
    expect(freeAmount(tempo)).toBe('90bpm');
    expect(freeAmount(tempo, 40)).toBe('40bpm');
    expect(freeValue(tempo)).toBe('90');
    expect(freeValue(free({ value: 0.256, unit: 'k' }))).toBe('0.26k');
  });
  it('a text or a named choice reads as written', () => {
    expect(freeValue(free({ key: 'text', text: '867 5309' }))).toBe('867 5309');
    expect(freeValue(free({ key: 'choice', value: 2, lo: 0, hi: 3, labels: ['a', 'b', 'c', 'd'] }))).toBe('c');
  });
});

describe("a free()'s control, cells' (#747)", () => {
  it('every free() of every example has its control, at an address of its own', () => {
    let n = 0;
    for (const { source } of Object.values(EXAMPLES)) {
      const r = compilePiece(source);
      const controls = controlsOf(r, source);
      const frees = [...r.cells.values()].flatMap((c) => c.frees);
      const addresses = frees.map((f) => controlOf(controls, f)?.address);
      expect(addresses.every((a) => a !== undefined)).toBe(true);
      expect(new Set(addresses).size).toBe(frees.length);
      n += frees.length;
    }
    // (92 at cells v0.37.0: a count far below it means the examples lost their free()s, not that this holds)
    expect(n).toBeGreaterThan(80);
  });
});
