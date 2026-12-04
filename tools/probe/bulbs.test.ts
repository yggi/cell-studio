// Probe (not part of the gate): what a meter's own cells would cost and save drawn on its wheel instead of as nodes (#597, #701
// item 3, decisions 021 and 069): the text cell a `from bar` gives (`bar_meter`), and the cells only a meter's `swing=` or
// `bend=` reads (`&swing`, `&lean`). Each option is the real graph with those nodes and their edges taken out, laid out as the
// app lays a fresh graph (500 ticks, layNet; the tower layout as `untangle.test.ts` lays it), three seeds, means. A bulb takes room
// round its wheel in the app; here it takes none, so the saving is the most it can be.
// Run: PROBE=out.txt npx vitest run tools/probe/bulbs.test.ts   (ONLY=word; SEEDS=0,1,2; LAYOUTS=flow,tower). docs/notes/701-bulbs.md
import { describe, it } from 'vitest';
import { appendFileSync } from 'node:fs';
import { ForceLayout } from '../../src/layout/physics';
import type { GraphModel } from '../../src/layout/graph';
import { EXAMPLES } from '@yggi/cells';
import { compilePiece } from '../../src/compile';
import { buildGraph } from '../../src/layout/drawn';
import { TOWER_LAYOUT, type LayoutOptions } from '../../src/layout/options';
import { towerSetup } from '../../src/ui/towerSetup';
import { OPTIONS, type Option, without } from '../gallery/bulbs/model';

const log = (t: string) => appendFileSync(process.env.PROBE!, t + '\n');

type Row = { nodes: number; crossings: number; cost: number };

function measure(source: string, option: Option, tower: boolean, seed: number): Row & { removed: string[] } {
  const program = compilePiece(source);
  const { model: base, removed } = without(buildGraph(program), option);
  const setup = tower ? towerSetup(program, base) : null;
  const model = setup?.model ?? base;
  const l = new ForceLayout(undefined, { live: false, seed, ...(tower ? TOWER_LAYOUT : ({} as Partial<LayoutOptions>)), ...setup?.options });
  l.setGraph({ ...model, nodes: model.nodes.filter((n) => !n.petalOf) });
  l.tick(500);
  l.layNet();
  const q = l.quality();
  l.destroy();
  return { nodes: model.nodes.filter((n) => !n.petalOf).length, crossings: q.crossings, cost: q.cost, removed };
}

describe.runIf(process.env.PROBE)('a meter’s own cells on its wheel', () => {
  it('measures the library', { timeout: 1_800_000 }, () => {
    const only = process.env.ONLY;
    const pieces = Object.entries(EXAMPLES).filter(([k]) => !only || k.toLowerCase().includes(only.toLowerCase()));
    const seeds = (process.env.SEEDS ?? '0,1,2').split(',').map(Number);
    const layouts = (process.env.LAYOUTS ?? 'flow,tower').split(',');
    const NAMED = ['patchbay', 'swing', 'twelve', 'funk', 'aksak', 'electroswing'];
    log(`# A meter's own cells on its wheel (${pieces.length} pieces × ${seeds.length} seeds, means)\n`);
    for (const layout of layouts) {
      const mean = (rows: Row[], f: (r: Row) => number) => Math.round((rows.reduce((a, r) => a + f(r), 0) / rows.length) * 10) / 10;
      const table = new Map<Option, Map<string, { rows: Row[]; removed: string[] }>>();
      for (const option of OPTIONS) {
        const by = new Map<string, { rows: Row[]; removed: string[] }>();
        for (const [key, p] of pieces) {
          const rows: Row[] = [];
          let removed: string[] = [];
          for (const seed of seeds) {
            const m = measure(p.source, option, layout === 'tower', seed);
            rows.push(m);
            removed = m.removed;
          }
          by.set(key, { rows, removed });
        }
        table.set(option, by);
      }
      log(`## ${layout} layout\n`);
      log('| option | nodes (library) | crossings (library) | cost (library) | pieces changed |');
      log('|---|---|---|---|---|');
      for (const option of OPTIONS) {
        const by = table.get(option)!;
        const sum = (f: (r: Row) => number) => Math.round([...by.values()].reduce((a, x) => a + mean(x.rows, f), 0) * 10) / 10;
        log(`| ${option} | ${sum((r) => r.nodes)} | ${sum((r) => r.crossings)} | ${sum((r) => r.cost)} | ${[...by.values()].filter((x) => x.removed.length).length} |`);
      }
      log('\n| piece | option | removed | nodes | crossings | cost |');
      log('|---|---|---|---|---|---|');
      for (const key of NAMED.filter((k) => pieces.some(([p]) => p === k)))
        for (const option of OPTIONS) {
          const x = table.get(option)!.get(key)!;
          log(`| ${key} | ${option} | ${x.removed.join(', ') || '-'} | ${mean(x.rows, (r) => r.nodes)} | ${mean(x.rows, (r) => r.crossings)} | ${mean(x.rows, (r) => r.cost)} |`);
        }
      log('');
    }
  });
});
