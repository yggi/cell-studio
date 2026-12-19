import { describe, expect, it } from 'vitest';
import { EXAMPLES, planOf, resolveSeed, windowAt } from '@yggi/cells';
import { LocalEngine } from './engine';

// (BWV 847 takes the library's vibrato by `use`, yggi/cells#364: it compiles through the seed library)
const src = EXAMPLES.bwv847.source;

describe('the local engine: the plan here', () => {
  it("gives the plan's windows, and counts them", () => {
    const e = new LocalEngine();
    const p = planOf(src, undefined, { resolve: resolveSeed });
    e.load(p);
    expect(e.window(1, 0.25)).toEqual(windowAt(p, 1, 0.25));
    expect(e.stats()).toMatchObject({ kind: 'local', windows: 1 });
  });

  it('a drone (decision 028) starts where the run began', () => {
    const p = planOf('&a loop=A4');
    const e = new LocalEngine();
    e.load(p);
    expect(e.window(3, 0.25, 3)).toEqual(windowAt(p, 3, 0.25, { begins: 3 }));
    expect(e.window(3, 0.25, 3).events).toHaveLength(1);
  });
});
