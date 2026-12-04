import { isSide } from '../../layout/side';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { compilePiece } from '../../compile';
import { buildGraph } from '../../layout/drawn';
import { codeShifts, EXAMPLES } from '@yggi/cells';
import { routing } from '../../layout/routing';
import { cellView } from '../../layout/cellview';
import { snapshotOf, type GraphSnapshot } from '../snapshot';
import { GraphLayout } from './graphLayout.svelte';
import { bestRowOrder } from '../../layout/physics';
import type { RowTrial } from '../../layout/physics';
import type { RowTrials } from './rowTrials';

const snapshot = (key: keyof typeof EXAMPLES): GraphSnapshot => {
  const program = compilePiece(EXAMPLES[key].source);
  return snapshotOf(program, buildGraph(program), codeShifts(program), program.off, routing(program, program.off));
};

/** Everything drawn reads its own program: every node's cell, every edge's ends, the table it reads, what it carries. */
function expectConsistent(layout: GraphLayout, what: string) {
  const { program, model } = layout.shown;
  const ids = new Set(layout.nodes.map((n) => n.id));
  // (notes and scopes are in the margin, not the flow: layout/side.ts)
  expect(layout.nodes.map((n) => n.id).sort(), what).toEqual(
    model.nodes
      .filter((n) => !isSide(n))
      .map((n) => n.id)
      .sort(),
  );
  // (a product's junction reads its voice and its mix)
  for (const n of layout.nodes)
    for (const name of n.type === 'junction' ? [n.data.voice, n.data.mix] : [n.data.name]) expect(program.cells.has(name), `${what}: node ${n.id} reads ${name}`).toBe(true);
  for (const e of layout.edges) {
    expect(ids.has(e.source) && ids.has(e.target), `${what}: edge ${e.id}`).toBe(true);
    if (e.type !== 'pulse') continue;
    const d = e.data as { from: string; to: string; table: string | null; phaseCell: string | null; voice: string | null };
    for (const name of [d.from, d.to, d.table, d.phaseCell, d.voice]) if (name !== null) expect(program.cells.has(name), `${what}: ${e.id} reads ${name}`).toBe(true);
    // (what PulseEdge draws a bus from)
    expect(cellView(program, d.table ?? d.from, layout.shown.shifts, false), `${what}: ${e.id}`).not.toBeNull();
  }
}

describe('GraphLayout: one snapshot per piece', () => {
  let layout: GraphLayout | undefined;
  afterEach(() => layout?.destroy());

  it('swaps program, nodes and edges together: Baustelle → Baustelle II → Twinkle', { timeout: 60_000 }, () => {
    let lit = false;
    const first = snapshot('baustelle');
    layout = new GraphLayout(first, () => ({ lit, live: null, moment: null }));
    let opened = 0;
    for (const key of ['baustelle', 'resonanz', 'twinkle'] as const) {
      const next = key === 'baustelle' ? first : snapshot(key);
      layout.sync(next, ++opened);
      expect(layout.shown).toBe(next);
      expectConsistent(layout, key);
      // restyled (lit): the same snapshot, edges made again, still its own
      lit = true;
      layout.restyle();
      expectConsistent(layout, `${key}, lit`);
      lit = false;
      layout.restyle();
    }
  });

  it('drops what another piece’s graph has that the program doesn’t, in one place', () => {
    const a = snapshot('baustelle');
    const b = snapshot('twinkle');
    const mixed = snapshotOf(b.program, a.model, b.shifts, b.muted, b.routed);
    for (const n of mixed.model.nodes) for (const name of n.kind === 'junction' ? [n.voice, n.mix] : [n.cell.name]) expect(b.program.cells.has(name)).toBe(true);
    const junctions = new Set(mixed.model.nodes.flatMap((n) => (n.kind === 'junction' ? [n.id] : [])));
    for (const e of mixed.model.edges) for (const id of [e.from, e.to, e.source, e.target]) expect(junctions.has(id) || b.program.cells.has(id.slice(5))).toBe(true);
    for (const net of mixed.model.nets) expect(net.readers.every((id) => mixed.model.edges.some((e) => e.id === id))).toBe(true);
    // and a name of the other piece is null, not a throw
    const gone = [...a.program.cells.keys()].find((n) => !b.program.cells.has(n))!;
    expect(cellView(b.program, gone, b.shifts, false)).toBeNull();
  });

  it('keeps a snapshot built from one program whole', () => {
    const s = snapshot('resonanz');
    expect(snapshotOf(s.program, s.model, s.shifts, s.muted, s.routed).model).toBe(s.model);
  });
});

describe('a followed session’s next section, laid out held (#493)', () => {
  const of = (source: string): GraphSnapshot => {
    const program = compilePiece(source);
    return snapshotOf(program, buildGraph(program), codeShifts(program), program.off, routing(program, program.off));
  };
  const head = '&m step=1\n&A step=&m &B\n&B 0\n&v s=saw\n';
  const before = of(head + '&C 1\n&mix_ [&A * &v]\n&out_ loop=44k map=sample &mix_');
  const after = of(head + '&mix_ [&A * &v]\n&out_ loop=44k map=sample &mix_');

  it('keeps each node’s measured size, and fades a cell dropped out before it goes', () => {
    vi.useFakeTimers();
    try {
      const layout = new GraphLayout(before, () => ({ lit: false, live: null, moment: null }));
      layout.sync(before, 1, false, true);
      // (its first text settles in slices: drawn at the last)
      vi.runAllTimers();
      // (as the flow measures them)
      layout.nodes = layout.nodes.map((n) => ({ ...n, measured: { width: 128, height: 140 } }));
      const places = new Map(layout.nodes.map((n) => [n.id, n.position]));
      layout.sync(after, 1, false, true);
      const stays = layout.nodes.filter((n) => n.id !== 'cell:C');
      expect(stays.length).toBeGreaterThan(3);
      for (const n of stays) {
        expect(n.measured, n.id).toEqual({ width: 128, height: 140 });
        expect(n.position, n.id).toEqual(places.get(n.id));
      }
      expect(layout.nodes.find((n) => n.id === 'cell:C')).toMatchObject({ class: 'leaving', draggable: false, selectable: false });
      vi.advanceTimersByTime(400);
      expect(layout.nodes.some((n) => n.id === 'cell:C')).toBe(false);
      layout.destroy();
    } finally {
      vi.useRealTimers();
    }
  });
});

describe('a followed session’s first text: its rows’ order chosen off this thread (#672)', () => {
  /** A worker that answers when the test says: every trial asked, and the way to answer or fail it. */
  class Later implements RowTrials {
    readonly asked: { trial: RowTrial; answer: () => void; fail: () => void }[] = [];
    ask(trial: RowTrial): Promise<number> {
      return new Promise((resolve, reject) => {
        this.asked.push({ trial, answer: () => resolve(bestRowOrder(structuredClone(trial.model), structuredClone(trial.opts))), fail: () => reject(new Error('no worker')) });
      });
    }
    destroy() {}
  }
  const style = () => ({ lit: false, live: null, moment: null });
  const flush = () => new Promise((r) => setTimeout(r));
  /** Until the layout has drawn (its slices and batches run on timers), or 5 s. */
  const until = async (done: () => boolean) => {
    for (let i = 0; i < 1000 && !done(); i++) await new Promise((r) => setTimeout(r, 5));
  };
  let layout: GraphLayout | undefined;
  afterEach(() => layout?.destroy());
  /** Every node of the graph shown is mounted. */
  const whole = (l: GraphLayout) => l.nodes.length === l.shown.model.nodes.filter((n) => !isSide(n)).length;

  it('lays nothing out while the trials run, then the graph, once; the next of its shape asks nothing', { timeout: 60_000 }, async () => {
    const first = snapshot('twinkle');
    const rows = new Later();
    layout = new GraphLayout(first, style, undefined, 'flow', rows);
    layout.sync(first, 1, false, true);
    // (the page is free: no layout was done, the trial is out)
    expect(rows.asked.length).toBe(1);
    expect(layout.nodes).toEqual([]);
    expect(layout.shown).toBe(first);
    rows.asked[0]!.answer();
    await until(() => layout!.shown === first && whole(layout!));
    expect(layout.nodes.length).toBeGreaterThan(3);
    expectConsistent(layout, 'twinkle, after its trials');
    expect(rows.asked.length).toBe(1);
    // (another text of the same shape, a switch of the session or a rejoin: its order is known)
    const again = snapshot('twinkle');
    layout.sync(again, 2, false, true);
    expect(rows.asked.length).toBe(1);
    await until(() => layout!.shown === again && whole(layout!));
    expect(layout.shown).toBe(again);
  });

  it('asks nothing of a piece the user opens, nor of a held section after the first: the layout chooses itself', { timeout: 60_000 }, () => {
    const rows = new Later();
    const a = snapshot('twinkle');
    layout = new GraphLayout(a, style, undefined, 'flow', rows);
    layout.sync(a, 1);
    expect(rows.asked.length).toBe(0);
    expect(layout.nodes.length).toBeGreaterThan(3);
  });

  it('lets a later text supersede an earlier one still out: its answer is kept and not laid out', { timeout: 60_000 }, async () => {
    const one = snapshot('twinkle');
    const two = snapshot('baustelle');
    const rows = new Later();
    layout = new GraphLayout(one, style, undefined, 'flow', rows);
    layout.sync(one, 1, false, true);
    layout.sync(two, 2, false, true);
    expect(rows.asked.length).toBe(2);
    rows.asked[0]!.answer();
    await flush();
    expect(layout.shown).toBe(one);
    expect(layout.nodes).toEqual([]);
    rows.asked[1]!.answer();
    await until(() => layout!.shown === two && whole(layout!));
    expect(layout.shown).toBe(two);
    expectConsistent(layout, 'baustelle, after its trials');
    // (what the first learned is kept: the same shape again asks nothing)
    layout.sync(snapshot('twinkle'), 3, false, true);
    expect(rows.asked.length).toBe(2);
  });

  it('lays out here, choosing as it always did, when the worker fails', { timeout: 60_000 }, async () => {
    const first = snapshot('twinkle');
    const rows = new Later();
    layout = new GraphLayout(first, style, undefined, 'flow', rows);
    layout.sync(first, 1, false, true);
    rows.asked[0]!.fail();
    await until(() => layout!.shown === first && whole(layout!));
    expect(layout.shown).toBe(first);
    expect(layout.nodes.length).toBeGreaterThan(3);
    expect(rows.asked.length).toBe(1);
  });

  it('chooses here where there is no worker (null): as before', { timeout: 60_000 }, async () => {
    const first = snapshot('twinkle');
    layout = new GraphLayout(first, style, undefined, 'flow', null);
    layout.sync(first, 1, false, true);
    await until(() => whole(layout!));
    expect(layout.nodes.length).toBeGreaterThan(3);
  });
});

describe('a followed session’s first text settles in slices (#672)', () => {
  const style = () => ({ lit: false, live: null, moment: null });
  let layout: GraphLayout | undefined;
  afterEach(() => {
    layout?.destroy();
    vi.useRealTimers();
  });

  it('draws nothing until its last slice, and then the graph whole', { timeout: 60_000 }, () => {
    vi.useFakeTimers();
    const first = snapshot('twinkle');
    layout = new GraphLayout(first, style, undefined, 'flow', null);
    layout.sync(first, 1, false, true);
    // (laid out and begun to settle: not yet drawn)
    expect(layout.nodes).toEqual([]);
    vi.advanceTimersByTime(5);
    expect(layout.nodes).toEqual([]);
    vi.runAllTimers();
    expect(layout.nodes.length).toBeGreaterThan(3);
    expect(layout.shown).toBe(first);
    expectConsistent(layout, 'twinkle, settled in slices');
  });

  it('is finished by the next sync, which is laid onto it: the later text is the one shown', { timeout: 60_000 }, () => {
    vi.useFakeTimers();
    const one = snapshot('twinkle');
    const two = snapshot('baustelle');
    layout = new GraphLayout(one, style, undefined, 'flow', null);
    layout.sync(one, 1, false, true);
    layout.sync(two, 2, false, true);
    vi.runAllTimers();
    expect(layout.shown).toBe(two);
    expectConsistent(layout, 'baustelle, after twinkle’s slices');
  });

  it('is dropped by destroy: nothing is drawn after it', { timeout: 60_000 }, () => {
    vi.useFakeTimers();
    const first = snapshot('twinkle');
    layout = new GraphLayout(first, style, undefined, 'flow', null);
    layout.sync(first, 1, false, true);
    layout.destroy();
    vi.runAllTimers();
    expect(layout.nodes).toEqual([]);
  });
});

describe('a followed session’s first text mounts its nodes in batches (#672)', () => {
  const style = () => ({ lit: false, live: null, moment: null });
  let layout: GraphLayout | undefined;
  afterEach(() => {
    layout?.destroy();
    vi.useRealTimers();
  });
  const onlyTimers = () => vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] });
  /** Timers run, one at a time, until `stop` says so (or 200 of them). */
  const until = (stop: () => boolean) => {
    for (let i = 0; i < 200 && !stop(); i++) vi.advanceTimersToNextTimer();
  };

  it('mounts a first batch, then the rest, the edges between what is mounted, and the whole at the last', { timeout: 60_000 }, () => {
    onlyTimers();
    const first = snapshot('baustelle');
    layout = new GraphLayout(first, style, undefined, 'flow', null);
    layout.sync(first, 1, false, true);
    // (laid out: the first batch is in)
    until(() => layout!.nodes.length > 0);
    const total = layout.shown.model.nodes.filter((n) => !isSide(n)).length;
    expect(layout.nodes.length).toBeLessThan(total);
    let steps = 0;
    for (let n = layout.nodes.length; n < total; steps++) {
      const ids = new Set(layout.nodes.map((x) => x.id));
      // (every edge drawn runs between nodes drawn)
      for (const e of layout.edges) expect(ids.has(e.source) && ids.has(e.target), `${e.id} with ${layout.nodes.length} of ${total}`).toBe(true);
      vi.advanceTimersToNextTimer();
      expect(layout.nodes.length).toBeGreaterThan(n);
      n = layout.nodes.length;
    }
    expect(steps).toBeGreaterThan(1);
    vi.runAllTimers();
    expectConsistent(layout, 'baustelle, mounted in batches');
    expect(layout.edges.length).toBeGreaterThan(5);
  });

  it('is finished by the next sync, whose graph is the one shown: no node of the first is mounted after it', { timeout: 60_000 }, () => {
    onlyTimers();
    const one = snapshot('baustelle');
    const two = snapshot('twinkle');
    layout = new GraphLayout(one, style, undefined, 'flow', null);
    layout.sync(one, 1, false, true);
    until(() => layout!.nodes.length > 0);
    expect(layout.nodes.length).toBeLessThan(one.model.nodes.length);
    layout.sync(two, 2, false, true);
    vi.runAllTimers();
    expect(layout.shown).toBe(two);
    expectConsistent(layout, 'twinkle, after baustelle’s batches');
  });

  it('mounts a small graph at once', { timeout: 60_000 }, () => {
    onlyTimers();
    const first = snapshot('twovoices');
    layout = new GraphLayout(first, style, undefined, 'flow', null);
    layout.sync(first, 1, false, true);
    until(() => layout!.nodes.length > 0);
    expect(layout.nodes.length).toBe(first.model.nodes.filter((n) => !isSide(n)).length);
  });
});
