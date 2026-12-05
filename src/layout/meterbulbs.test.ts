import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { EXAMPLES } from '@yggi/cells';
import { buildGraph } from './drawn';
import { meterBulbs, meterReach } from './meterbulbs';

const graph = (key: keyof typeof EXAMPLES) => {
  const r = compilePiece(EXAMPLES[key].source);
  return { r, model: buildGraph(r) };
};
const onBar = (model: ReturnType<typeof buildGraph>) => [...model.bulbs].filter(([, host]) => host === 'bar').map(([b]) => b);

describe('a meter’s own cells are bulbs on its wheel (#597, #701 item 3)', () => {
  it('draws the bar’s text and its swing’s cell as bulbs, and leaves the tempo its node', () => {
    const { model } = graph('swing');
    expect(onBar(model).sort()).toEqual(['bar_meter', 'swing']);
    const ids = new Set(model.nodes.map((n) => n.id));
    expect(ids.has('cell:bar_meter')).toBe(false);
    expect(ids.has('cell:swing')).toBe(false);
    expect(ids.has('cell:tempo')).toBe(true);
    // (the wires into the meter are the wheel's own: no edge to it from a bulb)
    expect(model.edges.filter((e) => e.target === 'cell:bar' && /^cell:(bar_meter|swing)$/.test(e.source))).toEqual([]);
  });

  it('places each where its value is, and gives the wheel the room', () => {
    const { r, model } = graph('swing');
    const bulbs = meterBulbs(r, 'bar', onBar(model));
    const share = bulbs.find((b) => b.kind === 'share')!;
    const text = bulbs.find((b) => b.kind === 'text')!;
    // (the first pair's split: a quarter pulse, 2/3 of the way)
    expect(share.turn).toBeCloseTo(0.25 * (2 / 3));
    expect(share.share).toBeCloseTo(2 / 3);
    expect(text.text).toBe('4/4');
    expect(text.turn).toBeLessThan(1);
    const reach = (model.nodes.find((n) => n.id === 'cell:bar') as { reach?: { room: number } }).reach!;
    expect(reach.room).toBeGreaterThan(30);
    expect(reach.room).toBeLessThan(60);
  });

  it('draws a bend’s cell as a plain bulb at the lower left, and a meter written by hand has no text bulb', () => {
    const { r, model } = graph('twelve');
    const bulbs = meterBulbs(r, 'bar', onBar(model));
    expect(bulbs.map((b) => [b.name, b.kind])).toEqual([['lean', 'plain']]);
    expect(bulbs[0]!.turn).toBeCloseTo(0.64);
    expect(meterReach(bulbs, 148)!.below).toBeGreaterThan(0);
  });

  it('has no room for a meter with none', () => {
    expect(meterReach([], 148)).toBeNull();
    const { model } = graph('metronome');
    expect(onBar(model)).toEqual([]);
  });
});
