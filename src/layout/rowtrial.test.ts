import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { codeShifts, EXAMPLES } from '@yggi/cells';
import { buildGraph } from './drawn';
import { DEFAULT_LAYOUT } from './options';
import { bestRowOrder, ForceLayout } from './physics';

const graphOf = (key: keyof typeof EXAMPLES) => {
  const program = compilePiece(EXAMPLES[key].source);
  void codeShifts(program);
  return buildGraph(program);
};
const placed = (layout: ForceLayout, ids: readonly string[]) => ids.map((id) => layout.position(id));

describe('a fresh graph’s rows’ order as a trial another thread can run (#672)', () => {
  const g = graphOf('twinkle');

  it('is a job of plain data for a shape the layout doesn’t know, and none where its start is decided', () => {
    const layout = new ForceLayout(undefined, { live: false });
    const job = layout.rowTrial(g)!;
    expect(job.key).toMatch(/\S/);
    expect(job.model.nodes.length).toBeGreaterThan(3);
    // (a function and the table stay behind: the radius is the layout's, each trial lays out with a start fixed)
    expect('radius' in job.opts || 'rowOrders' in job.opts).toBe(false);
    expect(() => structuredClone(job)).not.toThrow();
    // (a start chosen by the options)
    expect(new ForceLayout(undefined, { live: false, rowOrder: 1 }).rowTrial(g)).toBeNull();
    // (a shape worked out ahead)
    expect(new ForceLayout(undefined, { live: false, rowOrders: new Map([[job.key, 5]]) }).rowTrial(g)).toBeNull();
    layout.destroy();
  });

  it('answers, on a copy, what the layout would choose: laid out with it, the nodes are where they are laid out choosing', () => {
    const own = new ForceLayout(undefined, { live: false });
    const job = own.rowTrial(g)!;
    const code = bestRowOrder(structuredClone(job.model), structuredClone(job.opts));
    own.setGraph(g);
    own.tick(60);
    const told = new ForceLayout(undefined, { live: false });
    told.learnRows(job.key, code);
    expect(told.rowTrial(g)).toBeNull();
    told.setGraph(g);
    told.tick(60);
    const ids = g.nodes.slice(0, 12).map((n) => n.id);
    expect(placed(told, ids)).toEqual(placed(own, ids));
    own.destroy();
    told.destroy();
  });

  it('keeps an answer in the layout’s own options: the default table and the one it was given are not written to', () => {
    const given = new Map<string, number>();
    const layout = new ForceLayout(undefined, { live: false, rowOrders: given });
    layout.learnRows('a shape', 4);
    expect(layout.options.rowOrders.get('a shape')).toBe(4);
    expect(given.size).toBe(0);
    expect(DEFAULT_LAYOUT.rowOrders.size).toBe(0);
    layout.destroy();
  });
});

describe('a layout settled in slices (#672)', () => {
  it('is the layout settled at once: the same ticks in slices put every node where they do together', () => {
    const g = graphOf('twinkle');
    const at = (settle: (l: ForceLayout) => void) => {
      const l = new ForceLayout(undefined, { live: false, rowOrder: 1 });
      l.setGraph(g);
      settle(l);
      const out = placed(
        l,
        g.nodes.map((n) => n.id),
      );
      l.destroy();
      return out;
    };
    const whole = at((l) => l.tick(220));
    const sliced = at((l) => {
      for (let left = 220; left > 0; left -= 16) l.tick(Math.min(16, left));
    });
    expect(sliced).toEqual(whole);
  });
});
