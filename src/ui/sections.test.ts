import { EXAMPLES } from '@yggi/cells';
import { describe, expect, it } from 'vitest';
import { compilePiece } from '../compile';
import { buildGraph } from '../layout/drawn';
import { nodeSections, sectionRgb } from './sections';
import { sectionTintRgb } from './theme';

describe('sections (decision 016)', () => {
  const program = compilePiece(EXAMPLES.hypercell.source);
  const model = buildGraph(program);
  const sections = nodeSections(program, model);
  const k = (name: string) => sections.get(`cell:${name}`)?.k;

  it('a voice takes the section that plays it, not its tag: stab, hook and pad apart though all are synths', () => {
    // (&sections: bassBar stabBar hookBar padBar beatBar rollBar riseBar)
    // (the hook one copy of an instrument, &hookV, since cells v0.36.0)
    expect([k('bass'), k('stab'), k('hookV'), k('padv'), k('riser')]).toEqual([0, 1, 2, 3, 6]);
    // (the copy's inner voices, mixed into it, take its section: #749)
    expect([k('hookV_hookA'), k('hookV_hookB')]).toEqual([2, 2]);
    // (where no section reaches, the tag's: the riser's sweep, tagged rise)
    expect(k('up')).toBe(6);
  });

  it("a mix's colour is the mean of what it mixes", () => {
    expect(sectionRgb(model, sections, 'cell:hookPart')).toEqual(sectionTintRgb(2, 7));
    // (a kit: of what plays it — the beat and the roll)
    const [beat, roll] = [sectionTintRgb(4, 7), sectionTintRgb(5, 7)];
    expect(sectionRgb(model, sections, 'cell:kit:voices')).toEqual([0, 1, 2].map((i) => Math.round((beat[i]! + roll[i]!) / 2)));
    // (a drum drawn on its kit, no node of its own: its kit's)
    expect(sectionRgb(model, sections, 'cell:bd')).toEqual(sectionRgb(model, sections, 'cell:kit:voices'));
    const two = compilePiece(`
&bar scan(1 1 1 1) step=100bpm
&sections step=4n &aBar &bBar
&a s=saw loop=C4
&b s=sine loop=C5
&ta step=&aBar 0
&tb step=&bBar 0
&both [&ta * &a, &tb * &b]
&song over=&sections step=4n [0,1]
&out map=sample [&both]
`);
    const m = buildGraph(two);
    const mean = sectionRgb(m, nodeSections(two, m), 'cell:both')!;
    const [a, b] = [sectionTintRgb(0, 2), sectionTintRgb(1, 2)];
    expect(mean).toEqual([0, 1, 2].map((i) => Math.round((a[i]! + b[i]!) / 2)));
  });
});
