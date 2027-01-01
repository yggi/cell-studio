// The cells compile adds under names no line writes (cells decisions 148, 151), read as the text writes them.
import { describe, expect, it } from 'vitest';
import { codeShifts, type CompileResult, EXAMPLES } from '@yggi/cells';
import { compilePiece } from '../compile';
import { connections, summary } from './describe';
import { buildGraph } from './drawn';
import { chainsOf, partsOf, spokenName } from './made';
import { liveAt } from './live';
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

describe('a named sum of notes, and chords spliced by name (cells decisions 152, 153)', () => {
  const HEAD =
    '&bar meter("4/4") step=120bpm\n&I over=scale(major, C) [0,2,4]\n&IV over=scale(major, C) [3,5,7]\n&roots step=1m 0 5\n&shape step=8n over=scale(major, C) 0 2 4\n&v s=saw\n';
  const piece = (lines: string, mix: string) => {
    const r = compilePiece(`${HEAD}${lines}\n&out loop=SAMPLE_RATE map=sample [${mix} * &v]`);
    const model = buildGraph(r);
    const wires = (on: ReadonlySet<string>) => model.edges.filter((e) => on.has(e.id)).map((e) => `${e.from.slice(5)} ${e.port} ${e.to.slice(5)}`);
    return { r, model, routed: wires(drawn(model, routing(r, r.off)).edges), live: (at: number) => wires(drawn(model, liveAt(r, codeShifts(r), r.off, at)).edges) };
  };
  const said = (r: CompileResult, name: string) =>
    summary(r, name)
      .map((b) => (typeof b === 'string' ? b : `&${b.ref}`))
      .join('');

  it('a sum is wired from what it names, and by no step it does not write', () => {
    const { r, model } = piece('&c [&shape + &roots - 12]', '&c');
    expect(r.diagnostics).toEqual([]);
    const into = model.edges.filter((e) => e.to === 'cell:c').map((e) => `${e.from.slice(5)} ${e.port}`);
    expect(into.sort()).toEqual(['roots braid', 'shape braid']);
    expect(said(r, 'c')).toBe('The notes of &shape, moved by &roots and 12 semitones down.');
    expect(connections(r, 'roots').find((c) => c.relation === 'used by')!.cells).toEqual(['c']);
  });
  it('a sum is on the way to the card, played whole in a mix or read by a line', () => {
    for (const [lines, mix, on] of [
      ['&c [&shape + &roots]', '&c', ['shape braid c', 'roots braid c', 'c braid out']],
      ['&c [&I + &roots]\n&a step=8n over=&c 0 1 2', '&a', ['I braid c', 'roots braid c', 'c over a']],
    ] as const) {
      const p = piece(lines, mix);
      expect(p.r.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
      for (const w of on) {
        expect(p.routed).toContain(w);
        expect(p.live(1.1), w).toContain(w);
      }
    }
  });
  it('a named sum inside another is wired by its own name, drawn and lit with it (#1319 in cells)', () => {
    const C = '&c [&shape + &roots]\n';
    for (const [lines, mix, on] of [
      [`${C}&d [&c + 12]`, '&d', ['shape braid c', 'roots braid c', 'c braid d', 'd braid out']],
      [`${C}&d [&c + 12]\n&e [&d - 5]`, '&e', ['roots braid c', 'c braid d', 'd braid e', 'e braid out']],
      [`${C}&fast step=16n over=scale(major, C) 0 1\n&d [&fast + &c]`, '&d', ['shape braid c', 'c braid d', 'fast braid d', 'd braid out']],
      // (&roots, the line of &c and read by nothing else, is a bulb on it)
      ['&c [&I + &roots]\n&d [&c + 12]\n&a step=8n over=&d 0 1 2', '&a', ['I braid c', 'c braid d', 'd over a']],
    ] as const) {
      const p = piece(lines, mix);
      expect(p.r.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
      const all = p.model.edges.map((e) => `${e.from.slice(5)} ${e.port} ${e.to.slice(5)}`);
      expect(all.filter((w) => /^(shape|roots|I) braid (d|e)$/.test(w))).toEqual([]);
      for (const w of on) {
        expect(p.routed, lines).toContain(w);
        expect(p.live(1.1), lines).toContain(w);
      }
    }
    const { r } = piece(`${C}&d [&c - 12]`, '&d');
    expect(connections(r, 'd').find((c) => c.relation === 'made of')!.cells).toEqual(['c']);
    expect(said(r, 'd')).toBe('The notes of &shape, moved by &roots and 12 semitones down.');
  });
  it('a sum nothing plays is not', () => {
    expect(piece('&c [&shape + &roots]', '&shape').routed.filter((w) => / c$|^c /.test(w))).toEqual([]);
  });
  it('chords read by name are on the way, and the one sounding is live', () => {
    const { r, routed, live } = piece('&changes step=1m &I &IV\n&a step=8n over=&changes 0 1 2', '&a');
    expect(r.diagnostics).toEqual([]);
    expect(routed).toEqual(expect.arrayContaining(['I braid changes', 'IV braid changes']));
    // (a bar is 2 s)
    const chord = (at: number) => live(at).filter((w) => w.endsWith('braid changes'));
    expect([chord(1.1), chord(3.1), chord(5.1)]).toEqual([['I braid changes'], ['IV braid changes'], ['I braid changes']]);
  });
  it('a line of chords that is its own clock is live only on the chords it plays, not in its rests', () => {
    const { r } = piece('&dial step=1 &I ~', '&dial');
    // (&I hangs on it as a bulb, with no wire: asked of the cell)
    const lit = (at: number) => liveAt(r, codeShifts(r), r.off, at).nodes.has('cell:I');
    expect(r.cells.get('dial')!.clock).toBe('dial');
    expect([lit(0.5), lit(1.5)]).toEqual([true, false]);
  });
});

describe('a length written as a time, where a tempo moves (cells decision 154)', () => {
  const r = compilePiece(
    `&k step=1m .2 .8\n&bar meter("4/4") step=60..120bpm * &k\n&t step=4n over=scale(major, C) 0 2\n&e map=adsr .01 8n 0 4n*2\n&v s=saw env=&e glide=8n\n&out loop=SAMPLE_RATE map=sample [&t * &v]`,
  );
  it('is a wire from its clock, on the way, and said as it is written', () => {
    expect(r.diagnostics).toEqual([]);
    expect(r.cells.get('v')!.paramCells.glide).toMatchObject({ factors: [], length: { clock: 'bar' } }); // (else this tests nothing)
    const model = buildGraph(r);
    const { edges } = drawn(model, routing(r, r.off));
    const wires = model.edges.filter((e) => edges.has(e.id)).map((e) => `${e.from.slice(5)} ${e.port} ${e.to.slice(5)}`);
    expect(wires).toEqual(expect.arrayContaining(['bar glide v', 'bar decay e', 'bar release e']));
    expect(summary(r, 'e').join('')).toMatch(/^An envelope: in over 0\.01 s, down to 0 over 8n, out over [\d.]+ s/);
  });
});
