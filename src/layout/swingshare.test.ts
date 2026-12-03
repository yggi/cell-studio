import { describe, expect, it } from 'vitest';
import { setAttr } from '@yggi/cells/edit';
import { compilePiece } from '../compile';
import { DETENTS, SHARE_RANGE, settle, shareText, swingLevels, withShare, writtenSwing } from './swingshare';

describe('a meter’s swing as the details set it (#701)', () => {
  it('reads the levels of a swing= value, each with its share', () => {
    expect(swingLevels('8n:2/3')).toEqual([{ level: '8n', share: 2 / 3, text: '2/3', cell: null }]);
    expect(swingLevels('8n:.6,16n:0.5')!.map((l) => [l.level, l.share])).toEqual([
      ['8n', 0.6],
      ['16n', 0.5],
    ]);
    expect(swingLevels('8t:.55')![0]!.level).toBe('8t');
  });

  it('leaves a share that is a cell’s or free to its own control: no number, the cell named', () => {
    expect(swingLevels('8n:&lean')).toEqual([{ level: '8n', share: null, text: '&lean', cell: 'lean' }]);
    const free = swingLevels('8n:free(2/3, 1/2..3/4),16n:.5')!;
    expect(free.map((l) => [l.level, l.share, l.cell])).toEqual([
      ['8n', null, null],
      ['16n', 0.5, null],
    ]);
  });

  it('reads nothing where it is not level:share pairs: a bare share, a cell, nothing', () => {
    for (const v of ['.6', '&swing', 'free(.6, .5..1)', '8n:', ':.6', '', undefined]) expect(swingLevels(v), String(v)).toBeNull();
  });

  it('writes a share as the language does: the straight, the triplet and the hard swing by name, the rest to two places', () => {
    expect([0.5, 2 / 3, 0.667, 0.6, 0.62, 0.7, 0.75, 0.755].map(shareText)).toEqual(['1/2', '2/3', '2/3', '.6', '.62', '.7', '3/4', '.76']);
  });

  it('settles a release near a detent on it, and keeps a share within the slider’s range', () => {
    expect(settle(0.505)).toBe(DETENTS[0]);
    expect(settle(0.66)).toBe(DETENTS[1]);
    expect(settle(0.62)).toBe(0.62);
    expect(settle(0.2)).toBe(SHARE_RANGE.lo);
    expect(settle(0.99)).toBe(SHARE_RANGE.hi);
  });

  it('sets one level’s share and keeps the others as written', () => {
    const levels = swingLevels('8n:.6,16n:free(.5, .5..2/3)')!;
    expect(withShare(levels, 0, 2 / 3)).toBe('8n:2/3,16n:free(.5, .5..2/3)');
    expect(withShare(levels, 1, 0.58)).toBe('8n:.6,16n:.58');
  });

  const PIECE = (head: string) => `${head}\n&tempo step=free(120bpm, 60..240)\n&a step=8n 0 2\n&v s=sine loop=C4\n&out loop=SAMPLE_RATE map=sample [&a * &v]\n`;

  it('reads the swing= as written on a taken bar’s head, its own line, and a cell’s', () => {
    const at = (head: string) => {
      const source = PIECE(head);
      return writtenSwing(compilePiece(source), source, 'bar');
    };
    expect(at('&bar swing=8n:2/3 from bar &tempo')).toBe('8n:2/3');
    expect(at('&bar meter("4/4") step=&tempo swing=8n:.6,16n:.5')).toBe('8n:.6,16n:.5');
    expect(at('&bar swing=8n:&lean from bar &tempo\n&lean .6')).toBe('8n:&lean');
    expect(at('&bar from bar &tempo')).toBeUndefined();
  });

  it('rewrites the swing= of a taken bar, and the piece plays the share it was moved to', () => {
    const source = PIECE('&bar swing=8n:2/3 from bar &tempo');
    const levels = swingLevels(writtenSwing(compilePiece(source), source, 'bar'))!;
    expect(levels.length).toBe(1);
    for (const share of [0.5, 0.58, 2 / 3, 0.72]) {
      const next = setAttr(source, 'bar', 'swing', withShare(levels, 0, share));
      expect(next.split('\n')[0]).toBe(`&bar swing=8n:${shareText(share)} from bar &tempo`);
      const bar = compilePiece(next).cells.get('bar');
      expect(bar?.meter?.swing?.[0]?.share ?? 0.5).toBeCloseTo(share, 2);
    }
  });
});
