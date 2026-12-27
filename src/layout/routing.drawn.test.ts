import { describe, expect, it } from 'vitest';
import { SAILOR_WITH_KIT } from './sailor.fixture';
import { codeShifts, type CompileResult, eventsBetween, EXAMPLES, plan } from '@yggi/cells';
import { mainLength, pieceTime } from '@yggi/cells/inspect';
import { compilePiece } from '../compile';
import { buildGraph } from './drawn';
import { liveAt } from './live';
import { drawn, edgeStateOf, nodeStateOf, routing } from './routing';

const OUT = '&out loop=SAMPLE_RATE map=sample';
const src = (...lines: string[]) => compilePiece(lines.join('\n'));
const on = (r: CompileResult, muted: ReadonlySet<string> = r.off) => routing(r, muted);
/** States as drawn, by short name: nodes `name`, edges `a->b` (step edges `a~>b`); a product's junction `*mix:entry`. */
function states(r: CompileResult, t: number | null, muted: ReadonlySet<string> = r.off) {
  const g = buildGraph(r);
  const routed = drawn(g, routing(r, muted));
  const live = t === null ? null : drawn(g, liveAt(r, codeShifts(r), muted, t));
  const out = new Map<string, string>();
  const short = (id: string) => id.replace(/cell:/g, '').replace(/junction:/g, '*');
  for (const n of g.nodes) out.set(short(n.id), nodeStateOf(n.id, muted, routed, live));
  // (a bulb is its cell, drawn on its host's wheel: its state, as the wheel draws it)
  for (const b of g.bulbs.keys()) out.set(b, nodeStateOf(`cell:${b}`, muted, routed, live));
  for (const e of g.edges) out.set(short(e.id), edgeStateOf(e, muted, routed, live));
  return out;
}

describe('routing: the clocks a parameter reads are wires too (#188, #193)', () => {
  // Baustelle II with a tape and a head that read the bar: `length=&bar/4`, `at=&bar*2/3`
  const resonanz = () => compilePiece(EXAMPLES.resonanz.source.replace('length=5', 'length=&bar/4').replace('at=1.15', 'at=&bar*2/3'));
  it("a read head's at= clock is lit with the head, as the tape's length= is", () => {
    const r = resonanz();
    expect(r.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
    expect(on(r).edges.has('cell:h1~at>cell:bar')).toBe(true);
    const static_ = states(r, null);
    const live = states(r, 3.3);
    for (const s of [static_, live]) expect(['on', 'live', 'idle']).toContain(s.get('tape~length>bar'));
    expect(['on', 'live', 'idle']).toContain(static_.get('h1~at>bar'));
    expect(['live', 'idle']).toContain(live.get('h1~at>bar'));
  });
  it("a voice's map=&table in a mix is one wire into the voice, lit with it", () => {
    const r = src('&bar step=1', '&mel step=&bar 0 2', '&curve 0 1 .3 -1', '&v loop=C4 map=&curve 0 1 2 3', '&w loop=C3', `${OUT} [&mel * &v, &mel * &w]`);
    const s = states(r, 0.2);
    expect([s.get('curve'), s.get('curve~map>v')]).toEqual(['live', 'live']);
    expect(s.has('curve~map>w')).toBe(false);
  });
});

describe('routing: one model for what the graph draws as part of the sound (#11)', () => {
  it('a cell that only moves a voice (a filter, a pitch) is part of the sound', () => {
    const r = src('&bar step=1', '&mel step=&bar 0 2', '&sweep ramp loop=.5 0 1', '&v s=saw loop=C3 lpf=200..2000 * &sweep', `${OUT} [&mel * &v]`);
    const s = states(r, 0.2);
    expect([s.get('sweep'), s.get('sweep->v')]).toEqual(['live', 'live']);
  });
  it("a voice's wave table (map=&curve) is part of its sound: one wire, from the table into the voice (#182)", () => {
    const r = src('&bar step=1', '&mel step=&bar 0 2', '&curve 0 1 .3 -1', '&v loop=C4 map=&curve 0 1 2 3', `${OUT} [&mel * &v]`);
    const e = buildGraph(r).edges.filter((x) => x.port === 'map');
    expect(e.map((x) => [x.from, x.to, x.band, x.width, x.pointer])).toEqual([['cell:curve', 'cell:v', 'cv', 4, true]]);
    const s = states(r, 0.2);
    expect([s.get('curve'), s.get('curve~map>v')]).toEqual(['live', 'live']);
    // (a built-in map is no wire)
    expect(buildGraph(src('&v loop=C4 map=amp 0 1', `${OUT} &v`)).edges.filter((x) => x.port === 'map')).toEqual([]);
  });
  it('a braid of chance choices plays, so it is routed', () => {
    const r = src('&bar step=4', '&g step=&bar [0|2|4]? ~ [5|7]?', '&v s=sine loop=C4', `${OUT} [&g * &v]`);
    expect(on(r).nodes.has('cell:g')).toBe(true);
    expect(states(r, null).get('g->*out:0')).toBe('on');
  });
  it('the step= chain moves what it drives: routed, and live while it plays', () => {
    const r = src('&bar step=2', '&half step=&bar*2 0', '&mel step=&half 0 2', '&v s=sine loop=C4', `${OUT} [&mel * &v]`);
    const s = states(r, 0.1);
    expect([s.get('mel~>half'), s.get('half~>bar')]).toEqual(['live', 'live']);
  });
  it('a selector: the section it has on lights what it steps, the others wait (a voice in two parts too: decision 016)', () => {
    const r = src(
      '&bar step=1',
      '&sections step=&bar &aBar &bBar',
      '&a step=&aBar 0',
      '&b step=&bBar 7',
      '&v s=tri loop=C4',
      '&w s=sine loop=C4',
      '&song over=&sections step=&bar/4 0 1',
      `${OUT} [&a * &v, &b * &w, &b * &v]`,
    );
    expect(r.diagnostics).toEqual([]);
    const keys = ['song', 'song->sections', 'sections', 'aBar', 'aBar->a~', 'a', 'a->*out:0', 'v', 'v->out', 'bBar', 'bBar->b~', 'b', 'b->*out:1', 'w', 'w->out'];
    const at = (t: number) => Object.fromEntries(keys.map((k) => [k, states(r, t).get(k)]));
    const [a, b] = [
      ['aBar', 'aBar->a~', 'a', 'a->*out:0'],
      ['bBar', 'bBar->b~', 'b', 'b->*out:1', 'w', 'w->out'],
    ];
    const both = { song: 'live', 'song->sections': 'live', sections: 'live', v: 'live', 'v->out': 'live' };
    expect(at(0.5)).toEqual({ ...both, ...Object.fromEntries(a.map((k) => [k, 'live'])), ...Object.fromEntries(b.map((k) => [k, 'idle'])) });
    expect(at(4.5)).toEqual({ ...both, ...Object.fromEntries(a.map((k) => [k, 'idle'])), ...Object.fromEntries(b.map((k) => [k, 'live'])) });
  });
  it('a kit: its members are part of the sound, and the one struck now is live', () => {
    const r = compilePiece(SAILOR_WITH_KIT);
    expect(['bd', 'sd', 'hh', 'kit', 'drums'].every((n) => on(r).nodes.has(`cell:${n}`))).toBe(true);
    const s = states(r, 0.05); // the kick (each member a bulb on the kit: no edge of its own)
    expect([s.get('kit->bd'), s.get('bd'), s.get('kit->hh'), s.get('hh')]).toEqual([undefined, 'live', undefined, 'idle']);
  });
  it('an instrument (a mix used like a voice) and a sound tape it records: all on the way while it plays', () => {
    const r = compilePiece(EXAMPLES.soundtape.source);
    const s = states(r, 3);
    for (const k of [
      'dry',
      'send',
      'tape',
      'left',
      'right',
      'far',
      'reel',
      'tune->*dry:0',
      '*dry:0->pluck',
      'pluck->dry',
      'dry->out',
      'tune->*send:0',
      '*send:0->pluck',
      'pluck->send',
      'send->tape',
      'left->out',
      'tape~>reel',
    ])
      expect(s.get(k), k).toBe('live');
  });
  it('a resonator excited by tape heads, and the heads into the sound card', () => {
    const r = compilePiece(EXAMPLES.resonanz.source);
    const s = states(r, 2);
    for (const k of ['hammer->*send:0', 'plate->send', 'send->tape', 'h1', 'h1->echo', 'echo->pipeA', 'pipeA->out', 'hammer->*site:0', '*site:0->plate', 'plate->site'])
      expect(s.get(k), k).toBe('live');
  });
  it('switched off: a mix off silences what only goes through it; its voices and their melodies are not routed', () => {
    const r = src('&bar step=1', '&mel step=&bar 0', '&v s=sine loop=C4', '&m [&mel * &v]', `${OUT} &m`);
    const s = states(r, 0.2, new Set(['cell:m']));
    expect([s.get('m'), s.get('v'), s.get('mel'), s.get('mel->*m:0'), s.get('*m:0->v'), s.get('v->m')]).toEqual(['off', 'unrouted', 'unrouted', 'unrouted', 'unrouted', 'off']);
  });
  it('a table read only through a turning table: what turns it is on the way', () => {
    const r = compilePiece(EXAMPLES.royal.source);
    const s = states(r, 1);
    expect([s.get('key~>theme'), s.get('scale->key')]).toEqual(['live', 'live']);
  });
});

describe('routing, every example', () => {
  // (a gap known in cells, expected to fail until the pin that carries its fix: it.fails turns red when it passes, so
  // the exception comes out then. None now: radio's, `* from band`'s ends not routed, came out at cells v0.23.0, #658)
  const gaps: Record<string, string> = {};
  for (const [key, p] of Object.entries(EXAMPLES)) {
    (gaps[key] ? it.fails : it)(`${key}: the drawn states agree with each other and with what plays${gaps[key] ? ` (a gap: ${gaps[key]})` : ''}`, () => {
      const r = compilePiece(p.source);
      const g = buildGraph(r);
      const shifts = codeShifts(r);
      const all = routing(r, r.off);
      const routed = drawn(g, all);
      const graphEdges = new Map(g.edges.map((e) => [e.id, e]));
      // every routed edge is drawn, unless it goes to a cell that isn't (the implicit grid, show=off)
      const shown = new Set(g.nodes.map((n) => n.id));
      for (const id of all.edges) {
        const [a, b] = id.split(/->|~>/);
        if (shown.has(a) && shown.has(b) && !g.alias.has(id)) expect(graphEdges.has(id), `${id} is not an edge of the graph`).toBe(true);
      }
      // a routed edge's ends are routed
      for (const id of routed.edges) {
        const e = graphEdges.get(id)!;
        expect(routed.nodes.has(e.source) && routed.nodes.has(e.target), `${id}: an end isn't routed`).toBe(true);
      }
      const pl = plan(r, shifts, r.off);
      const length = Math.min(40, mainLength(pieceTime(r)) ?? 20, Number.isFinite(pl.end) ? pl.end : Infinity);
      const events = eventsBetween(pl, 0, length);
      // every voice that plays is routed; while one of its notes sounds, it's live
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

describe('at rest, nothing is dimmed (#201)', () => {
  it('a cell and an edge that no sound reaches are on while stopped, unrouted once the transport is not', () => {
    const r = src('&bar step=1', '&mel step=&bar 0 2', '&lonely 0 1 2', '&v s=saw loop=C3', `${OUT} [&mel * &v]`);
    expect(states(r, null).get('lonely')).toBe('on');
    // paused or playing: the state at that moment
    expect(states(r, 0).get('lonely')).toBe('unrouted');
  });
  it('every example, stopped: every node and edge is on or off, never unrouted, idle or live', () => {
    const bad: string[] = [];
    for (const [key, p] of Object.entries(EXAMPLES)) {
      const s = states(compilePiece(p.source), null);
      for (const [k, v] of s) if (v !== 'on' && v !== 'off') bad.push(`${key}: ${k} ${v}`);
    }
    expect(bad).toEqual([]);
  });
});
