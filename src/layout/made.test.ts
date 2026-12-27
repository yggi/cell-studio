// The cells compile adds under names no line writes (cells decisions 148, 151), read as the text writes them.
import { describe, expect, it } from 'vitest';
import { EXAMPLES } from '@yggi/cells';
import { compilePiece } from '../compile';
import { connections } from './describe';
import { buildGraph } from './drawn';
import { chainsOf, partsOf, spokenName } from './made';
import { jacksOfNode } from './modules';
import { drawn, routing } from './routing';

const PIECE = `&bar meter("4/4") step=120bpm
&k step=4n .2 .8
&g step=4n .2 .8
&h step=2n .5 1
&t step=4n over=scale(major, C) 0 2
&v s=saw loop=C3 lpf=200..2000 * &k[>>1]
&ranged play=&t level=.2..0.6 * &g * &h &v
&plain play=&t level=&g &v
&bus hpf=100..300 * &h [&t * &v]
&cut [&k * .5 + .2]
&w s=saw loop=C3 gain=&cut
&kicks [&t * &w]
&duck compressor=-40:8 compressorkey=&kicks [&t * &v]
&out loop=SAMPLE_RATE map=sample [&ranged, &plain, &bus, &kicks, &duck]`;

describe('a part of a cell read for its value (cells decision 151)', () => {
  const r = compilePiece(PIECE);
  const model = buildGraph(r);
  const wires = model.edges.map((e) => `${e.from.slice(5)} ${e.port} ${e.to.slice(5)}`);
  it('compiles, with cells no line writes (else this tests nothing)', () => {
    expect(r.diagnostics).toEqual([]);
    expect([...r.cells.keys()].filter((n) => partsOf(r, n)).sort()).toEqual(['0.2..0.6 * &g * &h', 'g+0', 'k[>>]']);
  });
  it('is no node: each reader is wired from the cell itself, turned as it is written', () => {
    expect(model.nodes.filter((n) => n.kind !== 'junction' && partsOf(r, n.cell.name))).toEqual([]);
    for (const w of ['k lpf v', 'g level ranged', 'h level ranged', 'g level plain']) expect(wires).toContain(w);
    expect(model.edges.find((e) => e.id === 'cell:k->cell:v')!.transforms).toEqual([[{ kind: 'delay', by: -1, unit: 'step' }]]);
    expect(model.edges.filter((e) => e.source === e.target)).toEqual([]);
  });
  it('fills the jack of its parameter, and is said by its name', () => {
    const v = model.nodes.find((n) => n.id === 'cell:v')!;
    expect(jacksOfNode(v)!.find((j) => j.port === 'lpf')).toMatchObject({ patched: ['k'], knob: '200..2000' });
    expect(connections(r, 'v').find((c) => c.relation === 'shaped by')!.cells).toEqual(['k']);
    expect(connections(r, 'k').find((c) => c.relation === 'moves')!.cells).toContain('v');
    expect(['k[>>]', 'g+0', '0.2..0.6 * &g', 'λ3_4', 'k'].map(spokenName)).toEqual(['&k[>>]', '&g', '0.2..0.6 * &g', '&(…)', '&k']);
  });
  it('is on the way to the card, as is what a sum adds, a mix’s own parameter and a compressor’s key: nothing dimmed', () => {
    const routed = drawn(model, routing(r, r.off));
    expect(model.edges.filter((e) => !routed.edges.has(e.id)).map((e) => e.id)).toEqual([]);
    expect(model.nodes.filter((n) => !routed.nodes.has(n.id)).map((n) => n.id)).toEqual([]);
  });
  it('a compressor’s key alone is no way to the card for what plays into it', () => {
    const q = compilePiece(PIECE.replace('&bus, &kicks, &duck]', '&bus]'));
    expect(routing(q, q.off).nodes.has('cell:kicks')).toBe(false);
  });
});

describe('a voice put through processors (cells decision 148)', () => {
  const r = compilePiece(EXAMPLES.pipes.source);
  const model = buildGraph(r);
  it('Pipes: each voice’s processors are its own line’s, what the line gives them and what plays it told apart', () => {
    const chains = chainsOf(r);
    expect([...chains.keys()].sort()).toEqual(['arp', 'bass', 'pad']);
    expect([...chains].map(([v, c]) => [v, c.given, c.players]).sort()).toEqual([
      ['arp', ['key', 'sweep'], ['line']],
      ['bass', [], ['line']],
      ['pad', ['key'], ['line']],
    ]);
    // (every cell compile added is in one of them, a digit's too: what is left is what the text writes and its from lines give)
    const inChain = new Set([...chains.values()].flatMap((c) => [...c.cells]));
    const left = [...r.cells.values()].filter((c) => !c.implicit && !c.lambda && !inChain.has(c.name)).map((c) => c.name);
    expect(left.sort()).toEqual(['arp', 'bar', 'bar_meter', 'bass', 'key', 'key_mode', 'line', 'out', 'pad', 'sweep', 'tempo', 'tonic']);
  });
  it('is drawn as the voice: no node of the processors’, the cells its line names wired into it, all of it on the way', () => {
    const inChain = new Set([...chainsOf(r).values()].flatMap((c) => [...c.cells]));
    expect(model.nodes.filter((n) => inChain.has(n.kind === 'junction' ? n.mix : n.cell.name))).toEqual([]);
    expect(
      model.edges
        .filter((e) => e.port === 'through')
        .map((e) => e.id)
        .sort(),
    ).toEqual(['cell:key->cell:arp', 'cell:key->cell:pad', 'cell:sweep->cell:arp']);
    const routed = drawn(model, routing(r, r.off));
    // (a key's tonic and mode, read by value, are dimmed in every piece)
    expect(model.edges.filter((e) => !routed.edges.has(e.id) && e.source !== 'cell:key').map((e) => e.id)).toEqual([]);
  });
  it('a voice from a fragment keeps the fragment’s cells: only what follows `through` is folded in', () => {
    const q = compilePiece('&bar meter("4/4") step=120bpm\n&t step=1m 0 3\n&v loop=C4 from ensemble_lead through harmonizer(key=scale(dorian, D))\n&out map=sample [&t * &v]');
    expect(q.ok).toBe(true);
    const gave = q.takes!.find((u) => !u.through)!.gave.map((n) => n.slice(1));
    expect(gave.length).toBeGreaterThan(1);
    expect(gave.filter((n) => chainsOf(q).get('v')?.cells.has(n))).toEqual([]);
    expect([...chainsOf(q).keys()]).toEqual(['v']);
    expect(chainsOf(compilePiece(EXAMPLES.pop.source)).size).toBe(0);
  });
});
