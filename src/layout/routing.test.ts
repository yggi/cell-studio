// Lifted from yggi/cells src/engine/routing.test.ts @ e7d8793 (v0.29.0): the view lives in Cell studio (cells decision 086, #650).
import { describe, expect, it } from 'vitest';
import { codeShifts, type CompileResult, compileSource as compileAlone, eventsBetween, EXAMPLES, plan, resolveSeed } from '@yggi/cells';
import { mainLength, pieceTime, writtenGraph } from '@yggi/cells/inspect';
import { type GraphEdge, type GraphModel } from './graph';
import { liveAt } from './live';
import { drawn, routing } from './routing';
/** As Cell studio compiles an example: its `use` lines read the seed library (#196); a text with none compiles as it would without. */
const compileSource: typeof compileAlone = (text, env, options) => compileAlone(text, env, { resolve: resolveSeed, ...options });

const OUT = '&out loop=SAMPLE_RATE map=sample';
const src = (...lines: string[]) => compileSource(lines.join('\n'));
const on = (r: CompileResult, muted: ReadonlySet<string> = r.off) => routing(r, muted);

describe('routing: one model for what the graph draws as part of the sound (#11)', () => {
  it('a groove: a chord of voices lights each of them while it sounds', () => {
    const r = src('&g step=2 [&bd, &hh] ~', '&bd s=sine loop=A1', '&hh s=white', `${OUT} [&g]`);
    const live = liveAt(r, codeShifts(r), r.off, 0.1);
    expect(['bd', 'hh'].map((n) => live.nodes.has(`cell:${n}`))).toEqual([true, true]);
  });
  it('a sound tape nothing hears is not part of the sound (nor what it records)', () => {
    const r = src(
      '&bar step=1',
      '&mel step=&bar 0',
      '&v s=sine loop=C4',
      '&send [&mel * &v]',
      '&tape step=&bar write=&send length=2',
      '&head read=&tape at=.5',
      `${OUT} [&mel * &v]`,
    );
    const n = on(r).nodes;
    expect([n.has('cell:tape'), n.has('cell:head'), n.has('cell:send')]).toEqual([false, false, false]);
    expect(n.has('cell:v')).toBe(true);
  });
  it('a table lent by a cell that splices one with its own: only the table its notes read', () => {
    const r = compileSource(EXAMPLES.cellscape.source);
    expect(on(r).edges.has('cell:canon->cell:lydian')).toBe(false);
    expect(on(r).edges.has('cell:melody->cell:lydian')).toBe(true);
  });
  it('an oscilloscope is on while what it watches is', () => {
    const r = compileSource(EXAMPLES.harmonograph.source);
    expect(on(r).nodes.has('cell:screen')).toBe(true);
    expect(on(r, new Set(['cell:tonic', 'cell:fifth'])).nodes.has('cell:screen')).toBe(false);
  });
});

describe('at rest, nothing is dimmed (#201)', () => {
  // (how fast: `timing.slow.test.ts`, #237)
  it('the heads at rest (the live state at time 0) are worked out for every example', () => {
    for (const p of Object.values(EXAMPLES)) {
      const r = compileSource(p.source, undefined, { resolve: resolveSeed });
      expect(liveAt(r, codeShifts(r), r.off, 0).seconds).toBe(0);
    }
  });

  it('and with no resolver, where a spliced line reads a table that doesn’t exist: drawn, not thrown (#307)', () => {
    const r = compileAlone('&bar meter("4/4") step=120bpm\n&v s=sine\n&a over=&missing step=4n 0\n&t step=4n &a 0\n&o map=sample [&t * &v]');
    expect(r.diagnostics.map((d) => d.message)).toContain('Unknown cell &missing');
    expect(liveAt(r, codeShifts(r), r.off, 0).seconds).toBe(0);
    for (const p of Object.values(EXAMPLES)) {
      const alone = compileAlone(p.source);
      expect(liveAt(alone, codeShifts(alone), alone.off, 0).seconds).toBe(0);
    }
  });
});

describe('a parameter a voice takes from an instrument is routed into the instrument (decision 067, #433)', () => {
  it('Patchbay: the filter contour goes into &vcf, where it is written and drawn, not into each oscillator', () => {
    const r = compileSource(EXAMPLES.patchbay.source);
    expect(r.cells.get('vcf')!.paramCells.lpf!.factors).toContain('contour');
    const { edges } = routing(r, new Set());
    expect([...edges]).toContain('cell:contour->cell:vcf');
    expect([...edges].filter((id) => id.startsWith('cell:contour->'))).toEqual(['cell:contour->cell:vcf']);
    // (every routed edge between two cells is one the graph draws)
    const drawnIds = new Set(writtenGraph(r).edges.map((e) => e.id));
    for (const id of ['cell:contour->cell:vcf', 'cell:sweep->cell:vcf', 'cell:jitter->cell:vcf']) expect(drawnIds.has(id), id).toBe(true);
  });
});

describe('an envelope is routed into the voice it shapes', () => {
  // (no other test held it: the live view lights no envelope's wire, so the agreement below can't see it go, #326)
  it('a named map=adsr in the product: its wire into the voice is routed, and leaves with the envelope', () => {
    const r = src('&m step=1', '&t step=&m 0 7', '&shape map=adsr .01 .2 .5 .3', '&v s=tri loop=C4', `${OUT} [&t * &shape * &v]`);
    expect(r.outputs.map((o) => o.envelopeCell)).toEqual(['shape']);
    expect(on(r).edges.has('cell:shape->cell:v')).toBe(true);
    expect(on(src('&m step=1', '&t step=&m 0 7', '&v s=tri loop=C4', `${OUT} [&t * &v]`)).edges.has('cell:shape->cell:v')).toBe(false);
  });
});

// (lifted from yggi/cell-studio src/layout/routing.drawn.test.ts @ 23a5972, #326: routing, the live view and the
// events are the language's three answers to what sounds, and must agree; how a graph draws them stays Cell studio's)
describe('routing, the live view and the events agree, in every example', () => {
  for (const [key, { source }] of Object.entries(EXAMPLES)) {
    it(key, () => {
      const r = compileSource(source, undefined, { resolve: resolveSeed });
      const shifts = codeShifts(r);
      const all = routing(r, r.off);
      const pl = plan(r, shifts, r.off);
      const length = Math.min(40, mainLength(pieceTime(r)) ?? 20, Number.isFinite(pl.end) ? pl.end : Infinity);
      const events = eventsBetween(pl, 0, length);
      // every voice that plays is routed; while one of its notes sounds, it's live; nothing live isn't routed
      for (const e of events) expect(all.nodes.has(`cell:${e.voice}`), `&${e.voice} plays but isn't routed`).toBe(true);
      for (let t = 0.05; t < length; t += length / 23) {
        const live = liveAt(r, shifts, r.off, t);
        for (const n of live.nodes) expect(all.nodes.has(n), `${n} live at ${t.toFixed(2)} s, not routed`).toBe(true);
        for (const id of live.edges) expect(all.edges.has(id), `${id} live at ${t.toFixed(2)} s, not routed`).toBe(true);
        for (const e of events) if (e.at <= t && t < e.at + e.dur) expect(live.nodes.has(`cell:${e.voice}`), `&${e.voice} sounds at ${t.toFixed(2)} s, not live`).toBe(true);
      }
      // what moves a voice that plays (pitch and volume streams, parameter cells, envelopes) is routed
      for (const o of r.outputs)
        if (all.nodes.has(`cell:${o.voice}`) && events.some((e) => e.voice === o.voice)) {
          const v = r.cells.get(o.voice)!;
          const movers = [...o.mods, ...o.levels]
            .map((m) => m.cell)
            .concat(
              Object.values(v.paramCells ?? {}).flatMap((pc) => pc.factors),
              o.envelopeCell ?? [],
            );
          for (const m of movers) if (!r.off.has(`cell:${m}`)) expect(all.nodes.has(`cell:${m}`), `&${m} moves &${o.voice}, not routed`).toBe(true);
        }
    });
  }
});

describe('the routing as drawn (#618)', () => {
  it('an edge redrawn as another, a role into its band’s petal: the edge it is drawn as is routed, and its ends', () => {
    const edge = (source: string, target: string) => ({ id: `${source}->${target}`, source, target }) as unknown as GraphEdge;
    const model = {
      nodes: [],
      edges: [edge('cell:band', 'cell:drumsOut')],
      nets: [],
      alias: new Map([['cell:drums->cell:drumsOut', 'cell:band->cell:drumsOut']]),
      bulbs: new Map(),
    } as unknown as GraphModel;
    const r = drawn(model, { nodes: new Set(['cell:drums', 'cell:drumsOut']), edges: new Set(['cell:drums->cell:drumsOut']) });
    expect([...r.edges]).toEqual(['cell:band->cell:drumsOut']);
    expect(r.nodes.has('cell:band') && r.nodes.has('cell:drumsOut')).toBe(true);
  });
});

describe('two voices multiplied (cells v0.46.0, decision 156)', () => {
  const r = src('&a step=2 0 ~', '&one s=sine loop=C4', '&two s=sine loop=300', '&bell low=-3 [&one * &two]', `${OUT} [&a * &bell]`);

  it('light together, each with its wire into the mix, and go dark together', () => {
    expect(['cell:one', 'cell:two', 'cell:bell'].every((n) => on(r).nodes.has(n))).toBe(true);
    const live = (t: number) => liveAt(r, codeShifts(r), r.off, t);
    expect([...live(0.1).voices].sort()).toEqual(['cell:one', 'cell:two']);
    expect(['cell:one->cell:bell', 'cell:two->cell:bell'].filter((e) => live(0.1).edges.has(e))).toHaveLength(2);
  });
});

describe('a line that swings by itself (cells v0.46.0, decision 156)', () => {
  it('lights its own cells alone: its clock, named for it, is none of them', () => {
    const r = src('&bar meter("4/4") step=120bpm', '&a step=8n swing=.7 0 2 4 5', '&v s=sine loop=C4', `${OUT} [&a * &v]`);
    const live = liveAt(r, codeShifts(r), r.off, 0.3);
    expect([...live.cells.keys()].filter((n) => !r.cells.has(n))).toEqual([]);
    expect([...live.bars.keys()].filter((n) => !r.cells.has(n))).toEqual([]);
    // (a pair is half a second and its second step starts .7 through it: at .3 s the line is still on its first)
    expect(Math.floor(live.cells.get('a')!.local!)).toBe(0);
    expect(Math.floor(liveAt(r, codeShifts(r), r.off, 0.36).cells.get('a')!.local!)).toBe(1);
  });
});
