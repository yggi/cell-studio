import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { compilePiece, resolveNow } from '../compile';
import { cellId, edgeId, stepEdgeId, TIME_PARAMS, transformLabel } from '@yggi/cells/inspect';
import { type GraphModel } from './graph';
import { EXAMPLES, parse, readsOf } from '@yggi/cells';
import { expansion } from '@yggi/cells/repository';
import { chainsOf } from './made';
import { buildGraph } from './drawn';

/** The edge between two cells along the flow; through a product's junction (graph.ts) when they meet there: into a product whose voice is `to`, out of one whose voice is `from`. */
const between = (model: GraphModel, from: string, to: string) => {
  const voiceOf = (id: string) => model.nodes.flatMap((n) => (n.id === id && n.kind === 'junction' ? [n.voice] : []))[0];
  return (
    model.edges.find((x) => x.from === `cell:${from}` && x.to === `cell:${to}`) ??
    model.edges.find((x) => x.from === `cell:${from}` && voiceOf(x.to) === to) ??
    model.edges.find((x) => voiceOf(x.from) === from && x.to === `cell:${to}`)
  );
};

// An edge as a wire (docs/notes/nets.md): its port, band, width and the way the values flow.
const wireOf = (model: GraphModel, from: string, to: string) => {
  const e = between(model, from, to);
  return e && { port: e.port, band: e.band, width: e.width, pointer: e.pointer };
};

describe('edges as wires', () => {
  const g = buildGraph(compilePiece(readFileSync('tools/gallery/golden/golden.cells', 'utf8')));

  it('flow from what is read to the cell that reads it, whichever way the edge points', () => {
    expect(wireOf(g, 'bar', 'theme')).toMatchObject({ port: 'step', band: 'sync' }); // step=&bar
    expect(wireOf(g, 'mode', 'theme')).toMatchObject({ port: 'over', band: 'cv', pointer: true }); // over=&mode
    expect(g.bulbs.get('walkBar')).toBe('sections'); // &sections … &walkBar: a section, a bulb on its table (decision 016)
    expect(wireOf(g, 'bar', 'sections')).toMatchObject({ port: 'step', band: 'sync' }); // &sections step=&bar: the bus, once
    expect(between(g, 'sections', 'walk')).toMatchObject({ port: 'step', band: 'sync', bulb: 'walkBar' }); // step=&walkBar: from its bulb
    expect(g.bulbs.get('up')).toBe('tune'); // &tune … &up &up: read there only, a bulb on its track (#221)
    expect(wireOf(g, 'capstan', 'tape')).toMatchObject({ port: 'step', band: 'sync' });
  });

  it('a table a cell reads twice (map= and pitch=) is two wires, each with its own id (#182)', () => {
    const r = compilePiece(['&t 0 1 .3 -1', '&bar step=1', '&mel step=&bar 0 2', '&v loop=C4 map=&t pitch=&t 0 1 2 3', '&out loop=SAMPLE_RATE map=sample [&mel * &v]'].join('\n'));
    const from = buildGraph(r).edges.filter((x) => x.from === 'cell:t' && x.to === 'cell:v');
    expect(from.map((x) => x.port).sort()).toEqual(['map', 'pitch']);
    expect(new Set(from.map((x) => x.id)).size).toBe(2);
  });

  it('take their band from the port: values, ticks or sound', () => {
    expect(wireOf(g, 'motif', 'tape')).toMatchObject({ port: 'write', band: 'cv' }); // a tape of notes
    // (a read head is a bulb on its tape, decision 021: every cell its own node, the wire)
    expect(wireOf(buildGraph(compilePiece(readFileSync('tools/gallery/golden/golden.cells', 'utf8')), { bulbs: false }), 'tape', 'near')).toMatchObject({
      port: 'play',
      band: 'cv',
    });
    expect(wireOf(g, 'tape', 'near')).toBeUndefined();
    expect(wireOf(g, 'accent', 'flute')).toMatchObject({ port: 'level', band: 'cv' });
    expect(wireOf(g, 'vibrato', 'flute')).toMatchObject({ port: 'pitch', band: 'cv' });
    expect(wireOf(g, 'theme', 'flute')).toMatchObject({ port: 'voice', band: 'cv' });
    expect(wireOf(g, 'up', 'tune')).toBeUndefined(); // (a bulb's splice is its host's track, not a wire)
    expect(wireOf(g, 'hh', 'out')).toMatchObject({ port: 'mix', band: 'audio', pointer: false });
    expect(wireOf(g, 'piece', 'out')).toMatchObject({ port: 'about', band: 'none' });
  });

  it('are as wide as the values they carry at once: a table its entries, a chord its notes', () => {
    expect(wireOf(g, 'mode', 'theme')?.width).toBe(7);
    expect(wireOf(g, 'blues', 'walk')?.width).toBe(6);
    const chords = buildGraph(compilePiece('&c step=1 [0,4,7] 2\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [&c * &v]'));
    expect(wireOf(chords, 'c', 'v')).toMatchObject({ port: 'voice', width: 3 });
  });

  it('into a resonator with tines: as wide as its tines (a note picks one)', () => {
    const tines =
      '&bar scan(1 1 1 1) step=92bpm\n&notes 0 2 4 7 9 12 14 16\n&tune over=&notes step=8n 0 2 4\n&k body=tine loop=C4 0 2 4 7 9 12 14 16\n&out loop=SAMPLE_RATE map=sample [&tune * &k * .5]';
    expect(wireOf(buildGraph(compilePiece(tines)), 'tune', 'k')).toMatchObject({ port: 'voice', width: 8 });
    // the Kalimba reads through its tines and plays them: one wire between them (the same id), its tines wide
    expect(wireOf(buildGraph(compilePiece(EXAMPLES.kalimba.source)), 'kalimba', 'tune')).toMatchObject({ port: 'over', width: 8 });
  });

  it('carry sound where the source is a sound: a mix written to tape, a modulator, a wave in a pitch sum (FM)', () => {
    const sound = buildGraph(compilePiece(EXAMPLES.soundtape.source), { bulbs: false }).edges;
    expect(wireOf(buildGraph(compilePiece(EXAMPLES.soundtape.source)), 'send', 'tape')).toMatchObject({ port: 'write', band: 'audio' });
    expect(sound.filter((e) => e.port === 'play').map((e) => e.band)).toEqual(expect.arrayContaining(['audio']));
    expect(sound.filter((e) => e.port === 'play' && e.band !== 'audio')).toEqual([]);
    const notes = buildGraph(compilePiece(EXAMPLES.echotape.source)).edges;
    expect(notes.filter((e) => e.port === 'write' || e.port === 'play').map((e) => e.band)).toEqual(expect.arrayContaining(['cv']));
    expect(notes.filter((e) => (e.port === 'write' || e.port === 'play') && e.band !== 'cv')).toEqual([]);
    const fm = buildGraph(compilePiece('&t step=1 0 2\n&op loop=40 0 1 0 -1\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [(&t + &op) * &v]'));
    expect(wireOf(fm, 'op', 'v')).toMatchObject({ port: 'pitch', band: 'audio' });
  });

  it('a gate: a note bus out to its voices, their sound out of their own wheels into the mix (#234)', () => {
    const r = compilePiece(EXAMPLES.gate.source);
    const m = buildGraph(r);
    expect(wireOf(m, 'leadOut', 'lead')).toMatchObject({ port: 'voice', band: 'cv' });
    expect(wireOf(m, 'leadOut', 'bell')).toMatchObject({ port: 'voice', band: 'cv' });
    expect(between(m, 'leadOut', 'out')).toBeUndefined();
    expect(between(m, 'lead', 'out')).toMatchObject({ port: 'mix', band: 'audio', sound: 'lead' });
    expect(between(m, 'bell', 'out')).toMatchObject({ port: 'mix', band: 'audio', sound: 'bell' });
    expect(between(m, 'kit', 'out')).toMatchObject({ port: 'mix', band: 'audio', sound: 'kit' });
    // (one net: the gate's notes to every voice it plays)
    expect(m.nets.find((n) => n.id === 'net:cell:leadOut:voice')?.readers).toHaveLength(2);
    // (a gate's voices keep their nodes; a kit's, played by it only, are bulbs on it)
    expect(['lead', 'bell'].map((v) => m.bulbs.get(v))).toEqual([undefined, undefined]);
    expect(['bd', 'sd', 'hh'].map((v) => m.bulbs.get(v))).toEqual(['kit', 'kit', 'kit']);
  });
  it('a table read by several is a net: one trunk, an edge for each reader', () => {
    const net = g.nets.find((n) => n.owner === 'cell:mode');
    expect(net).toMatchObject({ port: 'over', band: 'cv' });
    expect(net!.readers.map((id) => g.edges.find((e) => e.id === id)!.to).sort()).toEqual(['cell:comp', 'cell:motif', 'cell:theme']);
    // (a table read by one is an edge, not a net)
    expect(g.nets.some((n) => n.owner === 'cell:alpha')).toBe(false);
  });

  // docs/decisions/010-canon-copies.md: a canon's copies and a tape's heads are one net with readers at a delay
  const delays = (model: ReturnType<typeof buildGraph>, owner: string) => {
    const net = model.nets.find((n) => n.owner === `cell:${owner}`)!;
    return net.readers.map((id) => {
      const e = model.edges.find((x) => x.id === id)!;
      // (into a product: the voice it is)
      const to = model.nodes.find((n) => n.id === e.to);
      return [to?.kind === 'junction' ? to.voice : e.to.slice('cell:'.length), transformLabel(e.transforms[0])];
    });
  };

  it('a canon is one net from its leader, a reader at a delay for each copy (Frère Jacques)', () => {
    const canon = buildGraph(compilePiece(EXAMPLES.canon.source));
    expect(canon.nets.find((n) => n.owner === 'cell:john')).toMatchObject({ port: 'voice', band: 'cv', delayed: true });
    // (each product written is a reader: the four voices in the left channel's mix, then in the right's)
    const copies = [
      ['v1', ''],
      ['v2', '[<<]'],
      ['v3', '[<<2]'],
      ['v4', '[<<3]'],
    ];
    expect(delays(canon, 'john')).toEqual([...copies, ...copies]);
  });

  it('copies spliced into several cells are a net too; plain refs stay edges of their own', () => {
    const src = (b: string) => `&m step=1 0 2 4\n&p &m\n&q ${b}\n&v s=sine loop=C4\n&w s=tri loop=C4\n&out loop=SAMPLE_RATE map=sample [&p * &v, &q * &w]`;
    const copies = buildGraph(compilePiece(src('&m[<<1]')));
    expect(copies.nets.find((n) => n.owner === 'cell:m')).toMatchObject({ port: 'braid', delayed: true });
    expect(delays(copies, 'm')).toEqual([
      ['p', ''],
      ['q', '[<<]'],
    ]);
    expect(buildGraph(compilePiece(src('&m'))).nets.some((n) => n.owner === 'cell:m')).toBe(false);
  });

  it('a tape’s heads are its net’s readers, each at its delay in seconds', () => {
    // (every cell its own node: drawn, the heads are bulbs on the tape — decision 021)
    const tape = buildGraph(compilePiece(EXAMPLES.echotape.source), { bulbs: false });
    expect(tape.nets.find((n) => n.owner === 'cell:tape')).toMatchObject({ port: 'play', delayed: true });
    expect(delays(tape, 'tape')).toEqual([
      ['near', 'at=0.375'],
      ['mid', 'at=0.75'],
      ['far', 'at=1.5'],
    ]);
    // (a melody playing several voices as written, no delay: a bus, laid reader to reader)
    expect(g.nets.find((n) => n.owner === 'cell:mode')?.delayed).toBe(false);
  });

  it('into a sound card of two channels: a sound in both, a pair (L R); a product into one, one wire; into a mono one, one wire', () => {
    expect(wireOf(buildGraph(compilePiece(EXAMPLES.soundtape.source)), 'dry', 'out')).toMatchObject({ port: 'mix', width: 2 }); // [&dry …] [&dry …]
    expect(wireOf(g, 'hh', 'out')).toMatchObject({ port: 'mix', width: 1 }); // [ … ] [ … &hats * &hh * .1]
    const mono = buildGraph(compilePiece('&t step=1 0 2\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [&t * &v]'));
    expect(wireOf(mono, 'v', 'out')).toMatchObject({ port: 'mix', width: 1 });
  });

  it('every edge of every example has a port and a band, and its ends are the edge’s', () => {
    for (const [key, p] of Object.entries(EXAMPLES)) {
      for (const e of buildGraph(compilePiece(p.source)).edges) {
        expect(e.port, `${key}: ${e.id}`).not.toBe('');
        expect(['sync', 'cv', 'audio', 'none']).toContain(e.band);
        expect(e.width, `${key}: ${e.id}`).toBeGreaterThanOrEqual(1);
        expect([e.source, e.target].sort()).toEqual([e.from, e.to].sort());
      }
    }
  });
});

describe('a tape’s read heads are bulbs on it (decision 021)', () => {
  it('a head that takes nothing but its tape: no node, its edges out leaving from its bulb, the tape turned with it', () => {
    const g = buildGraph(compilePiece(EXAMPLES.echotape.source));
    expect(['near', 'mid', 'far'].map((h) => g.bulbs.get(h))).toEqual(['tape', 'tape', 'tape']);
    expect(g.nodes.some((n) => n.id === 'cell:near')).toBe(false);
    expect(g.edges.some((e) => e.port === 'play')).toBe(false); // (the tape into its head: inside the wheel)
    const out = g.edges.filter((e) => e.bulb === 'near');
    expect(out.length).toBeGreaterThan(0);
    for (const e of out) expect(e).toMatchObject({ from: 'cell:tape', bulbAt: { r: expect.any(Number) } });
    // (unturned, the write head on top: a head an eighth of the way round sits up and to the right, outside the rim)
    const at = out[0].bulbAt!;
    expect(at.y).toBeLessThan(0);
    expect(at.x).toBeGreaterThan(0);
    expect(Math.hypot(at.x, at.y)).toBeGreaterThan(70);
    expect(g.nodes.find((n) => n.id === 'cell:tape')).toMatchObject({ reach: { room: expect.any(Number) } });
  });

  it('a head that takes more than its tape, or reads at a clock, stays a node of its own', () => {
    const src = (head: string) =>
      ['&reel motor=1', '&mel step=1 0 2', '&v loop=C4', '&lfo hold loop=1 0 1', '&tape step=&reel write=&mel length=4', head, '&out loop=44k map=sample [&h * &v]'].join('\n');
    expect(buildGraph(compilePiece(src('&h read=&tape at=1'))).bulbs.get('h')).toBe('tape');
    expect(buildGraph(compilePiece(src('&h read=&tape at=1 level=&lfo'))).bulbs.has('h')).toBe(false);
    expect(buildGraph(compilePiece(src('&h read=&tape at=&reel'))).bulbs.has('h')).toBe(false);
  });

  it('heads with no room for their bulbs stay nodes: two at one place, one on the write head, one the tape records', () => {
    const src = (...heads: string[]) =>
      [
        '&reel motor=1',
        '&mel step=1 0 2',
        '&v loop=C4',
        '&tape step=&reel write=&mel length=6',
        ...heads,
        `&out loop=44k map=sample [${heads.map((h) => `${h.split(' ')[0]} * &v`).join(', ')}]`,
      ].join('\n');
    // (a stereo pair at one place: the first a bulb, the second a node of its own, so each can be tapped)
    const pair = buildGraph(compilePiece(src('&l read=&tape at=2', '&r read=&tape at=2')));
    expect([pair.bulbs.get('l'), pair.bulbs.has('r')]).toEqual(['tape', false]);
    expect(pair.edges.some((e) => e.port === 'play' && e.to === 'cell:r')).toBe(true);
    // (on the write head: at=0, or a whole length round)
    for (const at of ['0', '6']) expect(buildGraph(compilePiece(src(`&h read=&tape at=${at}`))).bulbs.has('h')).toBe(false);
    // (a head the tape records, a loop: its write edge and its play edge are both drawn)
    const loop = buildGraph(
      compilePiece(['&reel motor=1', '&v loop=C4', '&a read=&tape at=1', '&tape step=&reel write=&a length=4', '&out loop=44k map=sample [&a * &v]'].join('\n')),
    );
    expect(loop.bulbs.has('a')).toBe(false);
    expect(loop.edges.filter((e) => e.port === 'write' || e.port === 'play').map((e) => `${e.from}->${e.to}:${e.port}`)).toEqual(
      expect.arrayContaining(['cell:a->cell:tape:write', 'cell:tape->cell:a:play']),
    );
  });
});

describe('a product is a junction (docs/notes/nets.md, decision 2)', () => {
  const g = buildGraph(compilePiece(readFileSync('tools/gallery/golden/golden.cells', 'utf8')));
  const junctionsOf = (model: GraphModel, voice: string) => model.nodes.filter((n) => n.kind === 'junction' && n.voice === voice);

  it('its terms go in, its notes go out to its voice (`is`), and the voice’s sound into the mix (#234: an unnamed gate)', () => {
    const m = buildGraph(compilePiece('&t step=1 0 2\n&acc map=amp step=1 1 .5\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [&t * &acc * &v * .4]'));
    expect(m.nodes.filter((n) => n.kind === 'junction')).toEqual([
      expect.objectContaining({ id: 'junction:out:0', mix: 'out', entry: 0, voice: 'v', notes: 't', levels: ['acc'], gain: 0.4 }),
    ]);
    const wires = m.edges.map((e) => [e.from, e.to, e.port, e.band, transformLabel(e.transforms[0])]);
    expect(wires).toEqual(
      expect.arrayContaining([
        ['cell:t', 'junction:out:0', 'voice', 'cv', ''],
        ['cell:acc', 'junction:out:0', 'level', 'cv', ''],
        ['junction:out:0', 'cell:v', 'is', 'cv', ''],
        ['cell:v', 'cell:out', 'mix', 'audio', '×0.4'],
      ]),
    );
    expect(m.edges.some((e) => e.from === 'cell:t' && e.to === 'cell:v')).toBe(false);
    expect(m.edges.some((e) => e.from === 'junction:out:0' && e.to === 'cell:out')).toBe(false);
  });

  it('a voice is where sound leaves: in the golden graph &lead takes notes from each of its products, its sound into each mix once', () => {
    expect(g.edges.filter((e) => e.to === 'cell:lead').map((e) => e.port)).toEqual(['is', 'is', 'is', 'is', 'is']);
    // which melody goes to which mix: each product says
    for (const j of junctionsOf(g, 'lead'))
      expect(
        g.edges.filter((e) => e.to === j.id && e.port === 'voice'),
        j.id,
      ).toHaveLength(1);
    expect(
      junctionsOf(g, 'lead')
        .map((j) => (j.kind === 'junction' ? j.mix : ''))
        .sort(),
    ).toEqual(['leadA', 'leadB', 'out', 'out', 'out']);
    expect(
      g.edges
        .filter((e) => e.from === 'cell:lead' && e.port === 'mix')
        .map((e) => e.to)
        .sort(),
    ).toEqual(['cell:leadA', 'cell:leadB', 'cell:out']);
  });

  it('a voice in several mixes is a net of sound; a sound alone goes into its mix as it is', () => {
    // (each junction sits on its voice's rim: layout/junctions.ts)
    expect(g.nets.find((n) => n.owner === 'cell:lead')?.port).toBe('mix');
    expect(wireOf(g, 'leadA', 'out')).toMatchObject({ port: 'mix', band: 'audio' }); // [&leadA, …]
  });

  it('an instrument in a product is its voice; a kit’s pattern is its sound', () => {
    const w = buildGraph(compilePiece(EXAMPLES.waveforms.source));
    expect(junctionsOf(w, 'bass')).toHaveLength(1);
    expect(wireOf(w, 'roots', 'bass')).toMatchObject({ port: 'voice' });
  });

  it('the routing’s pairs it stands for: the melody into each voice it plays on, the voice into the mix', () => {
    const e = between(g, 'theme', 'flute')!;
    expect(e.routes).toEqual([['cell:theme->cell:flute'], ['cell:flute->cell:out']]);
    expect(g.alias.get('cell:theme->cell:flute')).toBeUndefined();
    expect(g.alias.has('cell:theme->cell:flute')).toBe(true);
  });
});

describe('a parameter that takes a clock is a tap of it (delaytime=&bar*4/3, length=, at=)', () => {
  const tapOf = (model: GraphModel, from: string, to: string, port: string) => model.edges.find((e) => e.from === `cell:${from}` && e.to === `cell:${to}` && e.port === port);

  it('a sync wire from the clock to the cell, carrying its rate as written', () => {
    const acid = buildGraph(compilePiece(EXAMPLES.acid.source));
    const e = tapOf(acid, 'bar', 'tb303', 'delaytime')!;
    expect(e).toMatchObject({ band: 'sync', width: 1, pointer: false });
    expect(e.transforms).toEqual([
      [
        {
          kind: 'rate',
          by: [
            { op: '×', n: 4 },
            { op: '÷', n: 3 },
          ],
          per: 'step',
          whole: false,
        },
      ],
    ]);
    expect(transformLabel(e.transforms[0])).toBe('×4÷3');
  });

  it('into a meter: a reader of its net (ground), as a step is, so it blinks with it and isn’t drawn as an edge of its own', () => {
    const acid = buildGraph(compilePiece(EXAMPLES.acid.source));
    const net = acid.nets.find((n) => n.owner === 'cell:bar');
    expect(net).toMatchObject({ id: 'net:cell:bar:step', port: 'step', band: 'sync' });
    expect(net!.readers).toContain(tapOf(acid, 'bar', 'tb303', 'delaytime')!.id);
    // (only the clock tap: the voice isn't stepped)
    expect(acid.nets.filter((n) => n.port === 'delaytime')).toEqual([]);
  });

  it('beside a step from the same clock: a wire each', () => {
    const m = buildGraph(
      compilePiece(
        '&bar scan(1 1 1 1) step=120bpm\n&t step=4n 0 2\n&v s=sine loop=C4 delaytime=&bar*2 delay=.3\n&w step=4n length=&bar/4 write=&t\n&h read=&w at=&bar\n&out loop=SAMPLE_RATE map=sample [&h * &v]',
      ),
    );
    expect(tapOf(m, 'bar', 'v', 'delaytime')?.transforms.map(transformLabel)).toEqual(['×2']);
    expect(tapOf(m, 'bar', 'w', 'step')).toBeDefined();
    expect(tapOf(m, 'bar', 'w', 'length')?.transforms.map(transformLabel)).toEqual(['÷4']);
    expect(tapOf(m, 'bar', 'h', 'at')?.transforms.map(transformLabel)).toEqual(['']);
    expect(m.nets.find((n) => n.owner === 'cell:bar')!.readers).toHaveLength(5);
  });

  it('from a clock that is not a meter: an edge drawn, not a net', () => {
    const m = buildGraph(compilePiece('&lfo ramp loop=2 0 1\n&t step=1 0 2\n&v s=sine loop=C4 delaytime=&lfo/2 delay=.3\n&out loop=SAMPLE_RATE map=sample [&t * &v]'));
    expect(tapOf(m, 'lfo', 'v', 'delaytime')).toMatchObject({ band: 'sync', transforms: [[{ kind: 'rate', by: [{ op: '÷', n: 2 }] }]] });
    expect(m.nets.some((n) => n.owner === 'cell:lfo')).toBe(false);
  });
});

describe('a wire carries its transform', () => {
  const edge = (src: string, from: string, to: string) => between(buildGraph(compilePiece(src), { bulbs: false }), from, to)!;

  it('a canon: each voice its melody delayed, in steps, and its gain into the mix', () => {
    const src = EXAMPLES.canon.source;
    expect(edge(src, 'john', 'v1').transforms).toEqual([[]]);
    expect(edge(src, 'john', 'v2').transforms).toEqual([[{ kind: 'delay', by: 1, unit: 'step' }]]);
    expect(edge(src, 'john', 'v4').transforms).toEqual([[{ kind: 'delay', by: 3, unit: 'step' }]]);
    expect(edge(src, 'v2', 'left').transforms).toEqual([[{ kind: 'gain', by: 0.4 }]]);
  });

  it('a tape: each read head its delay, in tape-seconds', () => {
    const src = EXAMPLES.echotape.source;
    expect(edge(src, 'tape', 'near').transforms).toEqual([[{ kind: 'delay', by: 0.375, unit: 'second' }]]);
    expect(edge(src, 'tape', 'far').transforms).toEqual([[{ kind: 'delay', by: 1.5, unit: 'second' }]]);
    expect(edge(src, 'tune', 'tape').transforms).toEqual([[]]); // (the write head)
  });

  it('a pitch sum: a number transposes by semitones, a subtracted term is negated', () => {
    expect(edge(EXAMPLES.pertonos.source, 'alto', 'cello').transforms).toEqual([
      [
        { kind: 'delay', by: 1, unit: 'step' },
        { kind: 'transpose', by: -7, unit: 'semitone' },
      ],
    ]);
    const sum = '&t step=1 0 2\n&w hold loop=5 0 .2 0 -.2\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [(&t - &w[1:]) * &v]';
    expect(edge(sum, 'w', 'v')).toMatchObject({ port: 'pitch', transforms: [[{ kind: 'pick', pick: { kind: 'slice', from: 1, to: null } }, { kind: 'negate' }]] });
  });

  it('a step: its rate as written, per cycle, the whole braid, through a belt', () => {
    expect(edge('&m step=1 0\n&t step=&m*2 0', 'm', 't').transforms).toEqual([[{ kind: 'rate', by: [{ op: '×', n: 2 }], per: 'step', whole: false }]]);
    // (a tap of the meter, decision 040: its chain is its rate; a tap with none, the meter's own wire)
    expect(edge(EXAMPLES.echotape.source, 'bar', 'tune').transforms).toEqual([[]]);
    expect(edge('&bar scan(1 1 1 1) step=1\n&t step=1m/4 0', 'bar', 't').transforms).toEqual([[{ kind: 'rate', by: [{ op: '÷', n: 4 }], per: 'step', whole: false }]]);
    expect(edge(EXAMPLES.fifths.source, 'tune', 'twelve').transforms).toEqual([[{ kind: 'rate', by: [], per: 'cycle', whole: false }]]);
    // (a tap on a belt names itself on its wire, cells v0.4.0: `step=8n belt=3000` is `8n · belt`)
    expect(edge(EXAMPLES.automaton.source, 'bar', 'bells').transforms).toEqual([[{ kind: 'rate', by: [], per: 'step', whole: false, belt: 3000, tap: '8n' }]]);
    expect(edge(EXAMPLES.waveforms.source, 'tune', 'pluck').transforms).toEqual([[{ kind: 'rate', by: [], per: 'step', whole: true }]]);
    expect(edge('&m step=1 0\n&t step=&m*3/2 0', 'm', 't').transforms).toEqual([
      [
        {
          kind: 'rate',
          by: [
            { op: '×', n: 3 },
            { op: '÷', n: 2 },
          ],
          per: 'step',
          whole: false,
        },
      ],
    ]);
  });

  it('a ref written several times: one transform each, in order', () => {
    const e = edge('&m 0 4\n&t step=1 &m &m^$7 &m[1:] &m[<<2] &m^2', 'm', 't');
    expect(e.count).toBe(5);
    expect(e.transforms).toEqual([
      [],
      [{ kind: 'transpose', by: 7, unit: 'grid' }],
      [{ kind: 'pick', pick: { kind: 'slice', from: 1, to: null } }],
      [{ kind: 'delay', by: 2, unit: 'step' }],
      [{ kind: 'degree', by: 2 }],
    ]);
    expect(edge('&s scan(2 2 1 2 2 2 1)\n&t over=&s[>>2] step=1 0', 's', 't').transforms).toEqual([[{ kind: 'delay', by: -2, unit: 'step' }]]);
  });
});

/** A `&name` written on a cell's line, read back from the text: where it is written, and the transform written with it, as a label spells it. */
interface Token {
  readonly name: string;
  /** The attribute it is the value of (`over`, `step`, `lpf` …), `braid` (a step of the cell) or `mix` (in a mix's brackets). */
  readonly where: string;
  readonly written: string;
}

/** The lines of a piece, each with the lines it continues onto (a line ending in +, *, a comma or [ goes on). */
function linesOf(source: string): Map<number, string> {
  const lines = source.split('\n');
  const out = new Map<number, string>();
  // (each line without its comment, so a comment on a line that goes on doesn't hide the next: strings blanked first)
  const bare = (line: string) => line.replace(/"[^"]*"/g, '""').replace(/#.*$/, '');
  for (let i = 0; i < lines.length; i++) {
    const start = i;
    let text = bare(lines[i]);
    while (/[+*,[]\s*$/.test(text) && i + 1 < lines.length) text += ' ' + bare(lines[++i]);
    out.set(start + 1, text);
  }
  return out;
}

/**
 * The tokens on a line, its own name aside. Strings, comments and unnamed cells (`&( … )`: their tokens are on their own
 * lines in the graph) are left out. Independent of the parser: a name the graph drops shows up here.
 */
function tokensOn(line: string): Token[] {
  let text = line.replace(/"[^"]*"/g, '""').replace(/#.*$/, '');
  for (let i = text.indexOf('&('); i >= 0; i = text.indexOf('&(')) {
    let depth = 0;
    let j = i + 1;
    for (; j < text.length; j++)
      if (text[j] === '(') depth++;
      else if (text[j] === ')' && --depth === 0) break;
    text = text.slice(0, i) + '_' + text.slice(j + 1);
  }
  const at = /\bat=([\d.]+)/.exec(text)?.[1];
  const belt = /\bbelt=/.test(text);
  const out: Token[] = [];
  const re = /((?:degree\(|inverse\()*)&([A-Za-z_][A-Za-z0-9_]*(?:\.[A-Za-z_][A-Za-z0-9_]*)?)(\[[^\]]*\])?(\^\$?-?\d+)?/g;
  let first = true;
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (first && m.index === text.search(/\S/)) {
      first = false;
      continue;
    }
    first = false;
    // what is written after it: the operations' closing (innermost first), a rate's chain
    let rest = text.slice(m.index + m[0].length);
    let mul = 1;
    // (^n is a degree, as degree(&x, n): the innermost; ^$n a transposition after the tables)
    const degree = m[4] && !m[4].startsWith('^$');
    let add = degree ? +m[4].slice(1) : 0;
    for (const w of (m[1].match(/degree\(|inverse\(/g) ?? []).reverse()) {
      if (w === 'inverse(') {
        [mul, add] = [-mul, -add];
        rest = rest.replace(/^\s*\)/, '');
      } else {
        const n = /^\s*,\s*(-?\d+)\s*\)/.exec(rest);
        add += +(n?.[1] ?? 0);
        rest = rest.slice(n?.[0].length ?? 0);
      }
    }
    // where: the attribute whose value it is (through ranges, products and parentheses), else the braid or a mix
    let before = text.slice(0, m.index);
    let where: string | undefined;
    for (let guard = 0; guard < 20 && where === undefined; guard++) {
      const attr = /([a-z]+)=(?:[a-z]+\()?\(?$/.exec(before);
      if (attr) where = attr[1];
      else if (/[*+]\s*$/.test(before)) before = before.replace(/[^\s=]+\s*[*+]\s*$/, '');
      else if (/\b([a-z]+)=\([^)]*$/.test(before)) where = /\b([a-z]+)=\([^)]*$/.exec(before)![1];
      else break;
    }
    const inMix = (text.slice(0, m.index).match(/\[/g)?.length ?? 0) > (text.slice(0, m.index).match(/\]/g)?.length ?? 0);
    const shift = m[3] && /^\[(<<|>>)(\d*)\]$/.exec(m[3]);
    // (a meter's tap, `&bar:8n`: written on its wire where a belt is, as `8n · belt`)
    const tap = /^:([^\s*/]+)/.exec(rest)?.[1];
    if (tap) rest = rest.slice(tap.length + 1);
    const chain = (/^([*/][\d.]+)+/.exec(rest.replace(/^\)/, ''))?.[0] ?? '').replace(/\*/g, '×').replace(/\//g, '÷');
    const cycle = /cycle\($/.test(text.slice(0, m.index));
    // (an argument of a generator, spell(…, &keys, …): the steps it makes are its, not written)
    const call = !['', 'degree', 'inverse', 'cycle'].includes(openCall(text.slice(0, m.index)) ?? '');
    where = inMix ? 'mix' : (where ?? (call ? 'generated' : 'braid'));
    const written =
      where === 'step' || where === 'loop'
        ? [where === 'loop' ? 'loop' : '', belt ? (tap ?? '') : '', (cycle ? '⟳' : '') + chain, belt ? '· belt' : '']
        : TIME_PARAMS.has(where)
          ? [(cycle ? '⟳' : '') + chain]
          : [
              m[3] && !shift ? m[3] : '',
              shift ? `[${shift[1]}${shift[2] && shift[2] !== '1' ? shift[2] : ''}]` : '',
              mul < 0 ? 'inverse' : '',
              add ? `^${add}` : '',
              degree ? '' : (m[4] ?? ''),
              where === 'play' && at ? `at=${+at}` : '',
            ];
    out.push({ name: m[2], where, written: written.filter(Boolean).join(' ') });
  }
  return out;
}

/** The function whose parentheses are open at the end of a text (`spell(free(…), ` → spell; `about=(` → ''), if any. */
function openCall(text: string): string | undefined {
  let depth = 0;
  for (let i = text.length - 1; i >= 0; i--)
    if (text[i] === ')') depth++;
    else if (text[i] === '(' && depth-- === 0) return /[a-z]*$/.exec(text.slice(0, i))![0];
  return undefined;
}

/** The names cells gives the cells it makes from a slot read or a moving axis (`λstyle_2`, `λmine_2_0`): not the petals' (`λ47_25`). */
const MADE = /^λ[A-Za-z]/;
// (a digit, `&bar.beat`, is a cell cells makes, read off its owner: it has no line of its own, cells' decision 111)
const DIGIT = /^[A-Za-z_][A-Za-z0-9_]*\.[A-Za-z_][A-Za-z0-9_]*$/;

/** The port a name written as the value of an attribute is read through. */
const PORT: Readonly<Record<string, string>> = { loop: 'step', generated: 'braid' };

// Two tests read a piece's wires against what it writes, and each reads what the other can't.
//
// This one reads the piece's *written* lines with a regex (`tokensOn`): what a wire says about the name, the transform written on
// it (a pick, a shift, a rate chain), which cells' `readsOf` doesn't carry, and, from the other side, that every wire is a name
// written. It can't tell which cells it should check (a cell a `from` line makes has its span in the expanded text, not in the
// source: yggi/cells#618's swing and the band's outs went unseen, #675) and its guess of a name's port is a regex's (`bend=8n:&lean`),
// so a wire is looked for by its port and, failing that, by the two cells it joins.
//
// The next test reads cells' own list of what every cell reads, over the expanded text, so every cell is checked.
describe('every name written is one wire carrying the transform it writes, and every wire a name written', () => {
  const all = { ...Object.fromEntries(Object.entries(EXAMPLES).map(([k, p]) => [k, p.source])), golden: readFileSync('tools/gallery/golden/golden.cells', 'utf8') };

  for (const [key, source] of Object.entries(all))
    it(key, () => {
      // (as the app compiles it: a piece that uses the seed library resolves its uses, electroswing's among them)
      const program = compilePiece(source);
      const model = buildGraph(program);
      const lines = linesOf(source);
      const missing: string[] = [];
      // (a wire, by the line it is written on, the name written and the port: what the tokens matched)
      const matched = new Set<string>();
      const junctions = new Map(model.nodes.flatMap((n) => (n.kind === 'junction' ? [[n.id, n] as const] : [])));
      // (the stacks the gates play: a chord of lines, each line times its levels, cells #302)
      const stacked = new Set([...program.cells.values()].flatMap((g) => (g.gate?.lines?.length ? [g.gate.notes] : [])));
      let wires = 0;
      for (const c of program.cells.values()) {
        // (a cell compile made, `λstyle_2` for `&style[bite]` or `λmine_2_0` laid from a moving axis: it borrows the span of the line
        // it was made from and is no line anyone wrote, so the line's tokens are not its; the petals' `λ47_25` start with a digit;
        // and a digit, `&bar.beat`, made where it is written)
        if (c.lambda || c.implicit || MADE.test(c.name) || DIGIT.test(c.name)) continue;
        // (a section its table declares has no line of its own: its name is written on the table's, decision 016)
        const table = program.sections?.get(c.name);
        if (table && program.cells.get(table)?.span.line === c.span.line) continue;
        // (in a groove or a drum motif, read through the voices' kit, a chord of voices [&bd, &hh] is steps of its braid, not a mix)
        const groove = c.over === 'kit:voices';
        const tokens = tokensOn(lines.get(c.span.line) ?? '')
          .map((t) => (groove && t.where === 'mix' ? { ...t, where: 'braid' } : t))
          .filter((t) => program.cells.has(t.name));
        // each place a name is written in the braid is one of its wire's transforms, in order
        const written = new Map<string, Token[]>();
        for (const t of tokens) {
          const port = PORT[t.where] ?? t.where;
          const key = `${t.name}|${port}`;
          written.set(key, [...(written.get(key) ?? []), t]);
        }
        for (const [key, ts] of written) {
          const [name, port] = key.split('|');
          if (port === 'mix') {
            // in a mix: a sound alone goes in as it is; in a product, each name is one wire into that product's junction
            // (its voice, `is`; a term, with the transform written on it), one for each product it is written in
            const into = model.edges.filter((x) => x.from === cellId(name) && junctions.get(x.to)?.mix === c.name);
            const alone = model.edges.find((x) => x.from === cellId(name) && x.to === cellId(c.name) && (x.port === 'mix' || x.port === 'midi'));
            // (a product's voice: its notes come from the product's junction, its sound goes into the mix once — #234)
            const asVoice = [...junctions.values()].filter(
              (j) => j.kind === 'junction' && j.mix === c.name && j.voice === name && model.edges.some((x) => x.from === j.id && x.to === cellId(name) && x.port === 'is'),
            );
            const count = into.reduce((a, x) => a + x.count, 0) + asVoice.length + (alone && !asVoice.length ? 1 : 0);
            // (a sound alone in both channels of a sound card is one wire, a pair: L R)
            const pair = alone && alone.width === 2 && ts.length === count + 1;
            // (a voice multiplied by another and written again in the same mix, `[&ping * &pong, &ping * .15]`: no junction, and
            // one wire, as its sound goes in once: cells v0.46.0, decision 156)
            const ringed = !!alone && count === 1 && !!program.cells.get(c.name)?.mix?.some((b) => b.ring && (b.voice.name === name || b.ring.name === name));
            // (no exceptions: only a cell show=off hides, and then it is not in the graph at all)
            // (a gate in a mix goes in as the voices it plays, each from its own wheel: #234)
            const gate = program.cells.get(name);
            const voices = gate?.gate?.receivers ?? [];
            // (a stack a gate plays, cells #302: each member's line into it on play, its levels on level, cells #329)
            if (stacked.has(c.name)) {
              const e = model.edges.find((x) => x.from === cellId(name) && x.to === cellId(c.name) && (x.port === 'play' || x.port === 'level'));
              if (e) matched.add(`${c.name}|${name}|${e.port}`);
              else if (model.nodes.some((n) => n.id === cellId(name))) missing.push(`&${c.name}: &${name} (in the stack)`);
            }
            // (a groove in a mix goes in as the drums' kit it plays: one wire from the kit, however many grooves)
            else if (gate?.over === 'kit:voices') {
              expect(
                model.edges.some((x) => x.from === cellId('kit:voices') && x.to === cellId(c.name)),
                `&${c.name}: &${name} from the drums' kit`,
              ).toBe(true);
              matched.add(`${c.name}|${name}|mix`);
            } else if (voices.length)
              expect(
                voices.every((v) => model.edges.some((x) => x.from === cellId(v) && x.to === cellId(c.name))),
                `&${c.name}: &${name}'s voices`,
              ).toBe(true);
            // (a voice written on a gate's line, in a chord: the gate's notes go to it — its note bus)
            else if (c.gate?.receivers.includes(name)) {
              expect(
                model.edges.some((x) => x.from === cellId(c.name) && x.to === cellId(name) && x.port === 'voice'),
                `&${c.name} → &${name}`,
              ).toBe(true);
              matched.add(`${c.name}|${name}|mix`);
            } else if (count === 0 && model.edges.some((x) => x.from.startsWith(`${cellId(name)}_`) && x.to.startsWith('junction:'))) {
              // (a head that takes a fragment, `&cycle from five_to_twelve &day`: since cells v0.26.0 its fills are the cells that sound, wires of their own)
              matched.add(`${c.name}|${name}|mix`);
            } else if (
              count === 0 &&
              program.cells.get(c.name)?.valueReads?.includes(name) &&
              model.edges.some((x) => x.from === cellId(name) && x.to === cellId(c.name) && x.port === 'braid')
            ) {
              // (a cell the mix reads by value, a level or notes with their levels, `&tune * &leadV * &leadLevel`: compile writes
              // it into the product, and cells draws it as a braid wire into the mix, cells v0.28.0, yggi/cells#859)
              matched.add(`${c.name}|${name}|braid`);
            } else if (count === 0 && c.sum && model.edges.some((x) => x.from === cellId(name) && x.to === cellId(c.name) && x.port === 'braid')) {
              // (a value summed from another, `&bassLevel [&leadLevel + .1]`: compile folds it to a number, and cells draws what
              // it reads as a braid wire into it, cells v0.29.0)
              matched.add(`${c.name}|${name}|braid`);
            } else if (count === 0 && model.nodes.some((n) => n.id === cellId(name))) missing.push(`&${c.name}: &${name} (in the mix)`);
            else if (count) expect(pair ? count + 1 : ringed ? ts.length : count, `&${c.name}: &${name}, written ${ts.length} times in the mix`).toBe(ts.length);
            // each wire carries what is written on the name in its product: a pick, a shift (a number in the sum is the
            // product's: its label goes on after it), each token's once
            const left = ts.map((t) => t.written);
            for (const l of into.flatMap((x) => x.transforms.map(transformLabel))) {
              const at = left.reduce((best, w, i) => (l.startsWith(w) && (best < 0 || w.length > left[best].length) ? i : best), -1);
              expect(at, `&${c.name}: &${name} → ${l}, written ${left.join(', ')}`).toBeGreaterThanOrEqual(0);
              left.splice(at, 1);
            }
            if (count) matched.add(`${c.name}|${name}|mix`);
            wires += count;
            continue;
          }
          // (along the flow: into the cell whose line it is, but a note's link points from the note)
          const [from, to] = port === 'about' ? [c.name, name] : [name, c.name];
          // (a cell named on a MIDI card is its entry: a note bus into it, #208)
          const as = port === 'braid' && c.map?.kind === 'midi' ? 'midi' : port;
          // (the port the text suggests, else the wire between the two cells whatever its port: the tokens' attribute is a regex's
          // guess, which `bend=8n:&lean` and a sum in a braid defeat; the ports are checked where cells decides them, below)
          const e =
            model.edges.find((x) => x.from === cellId(from) && x.to === cellId(to) && x.port === as) ?? model.edges.find((x) => x.from === cellId(from) && x.to === cellId(to));
          if (!e) {
            // (a style read by slot, `lpf=… * &style[bite]`: through the cell compile makes for the slot, the style into it and it
            // into the reader: cells' `readsSlot`, yggi/cells#827)
            const through = [...program.cells.values()].some(
              (m) =>
                m.readsSlot?.cell === name &&
                model.edges.some((x) => x.from === cellId(name) && x.to === cellId(m.name)) &&
                model.edges.some((x) => x.from === cellId(m.name) && x.to === cellId(c.name)),
            );
            if (through) {
              wires++;
              continue;
            }
            // (drawn through a petal, hidden by show=off, or a name the graph reads elsewhere: a kit's voice)
            const ids = [edgeId(cellId(c.name), cellId(name)), edgeId(cellId(name), cellId(c.name)), stepEdgeId(cellId(c.name), cellId(name))];
            if (!ids.some((id) => model.alias.has(id))) missing.push(`&${c.name}: &${name} (${port})`);
            continue;
          }
          wires++;
          matched.add(`${c.name}|${name}|${e.port}`);
          const labels = e.transforms.map(transformLabel);
          if (ts[0].where === 'generated') continue;
          if (as === 'midi') continue;
          if (port === 'braid') expect(labels, `&${c.name}: &${name}`).toEqual(ts.map((t) => t.written));
          else expect(labels, `&${c.name}: ${port}=&${name}`).toEqual([ts[0].written]);
        }
      }
      expect(missing).toEqual([]);
      // (a piece of one cell names nothing: An oscillator, `&a loop=A4`, since its card went, cells #199)
      if ([...program.cells.values()].filter((c) => !c.lambda && !c.implicit).length > 1) expect(wires).toBeGreaterThan(0);
      // the other way: every wire is a name written, on the line of the cell that reads it (a note's link: the note's;
      // into a product: its mix's). Not a name: a product's own sound into its mix (the product is the entry), and a wire
      // drawn for a petal (its names are inside the &( … )).
      const forPetals = new Set([...model.alias.values()].filter(Boolean));
      const nameOf = (id: string) => id.slice('cell:'.length);
      // (a cell a `use` gave is written in its fragment, not here: a wire to or from one is the fragment's, or a name this
      // text writes, checked above)
      const given = new Set((program.takes ?? []).flatMap((u) => u.gave.map((n) => n.slice(1))));
      const unwritten = model.edges.flatMap((e) => {
        if (junctions.has(e.from) || forPetals.has(e.id)) return [];
        if (given.has(nameOf(e.from)) || given.has(nameOf(e.to))) return [];
        // (a wire into or out of a cell compile made: the style into its slot cell, a laid axis's terms: cells draws them, and its
        // own tests hold them, `graph.test.ts`)
        if (MADE.test(nameOf(e.from)) || MADE.test(nameOf(e.to))) return [];
        // (a gate's note bus is its braid as written, and a gate in a mix goes in as its voices: #234)
        const gateOf = (n: string) => !!program.cells.get(n)?.gate;
        if (e.port === 'voice' && gateOf(nameOf(e.from))) return [];
        const into = program.cells.get(nameOf(e.to));
        // (a tap of a meter, `step=16n`, names no cell: its wire comes from the meter it taps, decision 040; into a
        // table whose sections are bulbs, decision 016, the bulbs' tap)
        const tapping = (x: (typeof into & object) | undefined) => !!x?.step?.tap && x.step.driver === nameOf(e.from);
        if (e.port === 'step' && (tapping(into) || [...(program.sections ?? [])].some(([b, t]) => t === nameOf(e.to) && tapping(program.cells.get(b))))) return [];
        if (e.port === 'mix' && into?.mix?.some((b) => gateOf(b.voice.name) && program.cells.get(b.voice.name)!.gate!.receivers.includes(nameOf(e.from)))) return [];
        // (a gate spliced into a line goes in as its voices too, as into a mix: Electro swing's `&players` selector over
        // its gates, cells v0.27.0, a wire from each voice a spliced gate plays into the line)
        const splicedVoice = into?.units.some((u) => u.atom.kind === 'ref' && !!program.cells.get(u.atom.name)?.gate?.receivers.includes(nameOf(e.from)));
        if (e.port === 'braid' && splicedVoice) return [];
        // (an argument passed into a fragment's slot, `* from band(…, style=&style)`: written on the from line, into a cell
        // of the fragment's own, cells v0.27.0)
        if (into?.lambda) return [];
        // (the notes of a cell the mix reads by value, `&bassLine [&roots * .5]` in `[&bassLine * &bass]`: compile writes them
        // into the product, so its voice's notes come from the cell they read, cells v0.28.0, yggi/cells#859)
        const mixOf = junctions.get(e.to)?.mix;
        const byValue = mixOf ? (program.cells.get(mixOf)?.valueReads ?? []) : [];
        if (e.port === 'voice' && byValue.some((v) => program.cells.get(v)?.valueReads?.includes(nameOf(e.from)))) return [];
        // (the drums' kit: a groove's one wire into it, the names it writes; and its one wire into a mix a groove is in)
        const groove = (n: string) => program.cells.get(n)?.over === 'kit:voices';
        if (nameOf(e.from) === 'kit:voices' && ((e.port === 'over' && groove(nameOf(e.to))) || (e.port === 'mix' && into?.mix?.some((b) => groove(b.voice.name))))) return [];
        const key = junctions.has(e.to)
          ? `${junctions.get(e.to)!.mix}|${nameOf(e.from)}|mix`
          : e.port === 'about'
            ? `${nameOf(e.from)}|${nameOf(e.to)}|about`
            : `${nameOf(e.to)}|${nameOf(e.from)}|${e.port}`;
        // (a product's voice into a MIDI card: written in the card's products, as into a mix)
        const asEntry = e.port === 'midi' ? `${nameOf(e.to)}|${nameOf(e.from)}|mix` : key;
        return matched.has(key) || matched.has(asEntry) ? [] : [`${e.id} (${e.port})`];
      });
      expect(unwritten).toEqual([]);
    });
});

describe('every cell a line reads is a wire, from every cell of every example, those a from line makes too (#675)', () => {
  const all = { ...Object.fromEntries(Object.entries(EXAMPLES).map(([k, p]) => [k, p.source])), golden: readFileSync('tools/gallery/golden/golden.cells', 'utf8') };

  for (const [key, source] of Object.entries(all))
    it(key, () => {
      const program = compilePiece(source);
      const model = buildGraph(program);
      // (the piece with its `from` lines written in: every line of every cell, which a text's own lines are only some of)
      const decls = parse(expansion(source, { resolve: resolveNow }).text).cells;
      const junctions = new Map(model.nodes.flatMap((n) => (n.kind === 'junction' ? [[n.id, n.mix] as const] : [])));
      const norm = (id: string) => (junctions.has(id) ? cellId(junctions.get(id)!) : id);
      const wired = new Set<string>();
      for (const e of model.edges) {
        wired.add(`${norm(e.from)}|${norm(e.to)}`);
        wired.add(`${norm(e.to)}|${norm(e.from)}`);
      }
      const nodes = new Set(model.nodes.map((n) => n.id));
      const between = (a: string, b: string) => wired.has(`${cellId(a)}|${cellId(b)}`);
      const aliased = (a: string, b: string) =>
        [edgeId(cellId(a), cellId(b)), edgeId(cellId(b), cellId(a)), stepEdgeId(cellId(a), cellId(b)), stepEdgeId(cellId(b), cellId(a))].some((id) => model.alias.has(id));
      // (a style read by slot, `lpf=… * &style[bite]`: through the cell compile makes for the slot, the style into it and it into the
      // reader, yggi/cells#827; cells' own test counts it so)
      const throughSlot = (reader: string, style: string) =>
        [...program.cells.values()].some((m) => m.readsSlot?.cell === style && between(style, m.name) && between(m.name, reader));
      const throughDigit = (reader: string, owner: string) =>
        [...program.cells.keys()].some((n) => DIGIT.test(n) && n.startsWith(`${owner}.`) && between(owner, n) && between(n, reader));
      const missing: string[] = [];
      // (every cell the piece has is a line of the expansion: the lines are read, not guessed from the source, and none is left out)
      const names = new Set(decls.map((d) => d.name));
      // (a section its table declares has no line of its own: its name is written on the table's, decision 016)
      // (nor what a voice's `through` puts it through: compile's cells, drawn as the voice, `made.test.ts`)
      const inChain = new Set([...chainsOf(program).values()].flatMap((c) => [...c.cells]));
      const lines = [...program.cells.values()].filter(
        (c) => !inChain.has(c.name) && !c.lambda && !c.implicit && !MADE.test(c.name) && !DIGIT.test(c.name) && !program.sections?.has(c.name),
      );
      expect(
        lines.filter((c) => !names.has(c.name)).map((c) => `&${c.name}`),
        'cells with no line in the expansion',
      ).toEqual([]);
      for (const d of decls) {
        if (!d.name || !program.cells.has(d.name)) continue;
        // (a read inside an unnamed cell, `&key:λ19_5`, is its owner's)
        const owner = d.name.includes(':') ? d.name.split(':')[0]! : d.name;
        for (const r of readsOf(d)) {
          const read = program.cells.get(r.name);
          if (!read || read.implicit || r.name === d.name || r.name === owner) continue;
          // (an unnamed cell, `&( … )`: drawn as a petal on what reads it, which this test, like the one above, leaves to the petals')
          if (read.lambda || program.cells.get(d.name)?.lambda) continue;
          if (throughSlot(d.name, r.name) || throughSlot(owner, r.name)) continue;
          // (a digit read, `&bar.beat`: through the digit's own node, its owner's clock into it and it into the reader, cells' decision 111)
          if (throughDigit(d.name, r.name) || throughDigit(owner, r.name)) continue;
          if (between(d.name, r.name) || between(owner, r.name) || aliased(d.name, r.name) || aliased(owner, r.name)) continue;
          // (a cell the graph doesn't draw as a node of its own: a bulb on its host's wheel, a petal, show=off)
          if (!nodes.has(cellId(d.name)) || !nodes.has(cellId(r.name))) continue;
          missing.push(`&${d.name}: &${r.name} (${r.form})`);
        }
      }
      expect(missing).toEqual([]);
    });
});
