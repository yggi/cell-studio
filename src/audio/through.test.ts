import { describe, expect, it } from 'vitest';
import { compileSource, createPlayer, resolveSeed } from '@yggi/cells';
import { withHeldNotes } from '@yggi/cells/edit';
import { barSeconds } from '../session/follow';
import { PROCESSOR_NAMES } from '../ui/state/processor.svelte';
import page from '../../node_modules/@yggi/cells/docs/language/processors.md?raw';
import { inBar, processorControls, PROCESSORS, Through, withControls } from './through';

/**
 * cells' own timeline of keys (`HELD_TIMELINE`, tools/native-vectors.ts @ v0.41.0): 8 s at 120 bpm, the one its native
 * vectors (`fixtures/native/processor-*.json`, which the package leaves out) are written over.
 */
const TIMELINE = [
  { at: 0, keys: [60, 64, 67], velocities: [100, 100, 100] },
  { at: 1, keys: [60, 64, 67, 72], velocities: [100, 100, 100, 90] },
  { at: 2.06, keys: [60, 67, 72], velocities: [100, 100, 90] },
  { at: 3, keys: [], velocities: [] },
  { at: 3.5, keys: [62], velocities: [80] },
  { at: 4.03, keys: [62, 65, 69], velocities: [80, 70, 70] },
  { at: 5, keys: [57], velocities: [110] },
  { at: 6.07, keys: [57, 55], velocities: [110, 60] },
  { at: 7, keys: [], velocities: [] },
];
const RATE = 48000;
const WINDOW = 2048;
/** How many notes each vector holds at v0.41.0. */
const NOTES: Readonly<Record<string, number>> = { Arpeggiator: 53, Sequencer: 47, Euclid: 17, Transpose: 9, Chords: 13, 'Scale lock': 9 };

/** Each window of the timeline: the changes asked for in it, then its end (s), as `heldOf` plays a vector. */
function play(change: (c: (typeof TIMELINE)[number]) => void, to: (s: number) => void): void {
  let next = 0;
  for (let f = 0; f < 8 * RATE; f += WINDOW) {
    while (next < TIMELINE.length && Math.round(TIMELINE[next]!.at * RATE) < f + WINDOW) change(TIMELINE[next++]!);
    to(Math.min(8 * RATE, f + WINDOW) / RATE);
  }
}

describe('a processor over the keys (#784)', () => {
  it("offers the six of cells' page that play over the keys", () => {
    expect([...PROCESSORS.keys()].sort()).toEqual([...PROCESSOR_NAMES].sort());
  });

  it('leaves out Lanes, whose notes are its own whatever keys are held', () => {
    expect(page).toContain('\n## Lanes\n'); // (else this tests nothing)
    expect(PROCESSORS.has('Lanes')).toBe(false);
  });

  it.each([...PROCESSORS.keys()])("%s plays its native vector's notes over the vector's timeline, each let go where it is", (name) => {
    const text = PROCESSORS.get(name)!;
    const through = new Through(text, { window: WINDOW });
    const got: { at: number; end: number | null; freq: number }[] = [];
    play(
      (c) =>
        through.hold(
          c.keys.map((note, i) => ({ note, velocity: c.velocities[i]! })),
          c.at,
        ),
      (s) => {
        for (const t of through.advance(s)) {
          if (t.on) got.push({ at: t.at, end: null, freq: t.freq });
          else got.find((g) => g.end === null && g.freq === t.freq)!.end = t.at;
        }
      },
    );
    // (the vector, played: the live player over the same text and keys)
    const player = createPlayer({ probe: true, compile: { resolve: resolveSeed } });
    play(
      (c) => void player.load(withHeldNotes(text, c.keys, c.velocities, { into: 'in' }), c.at),
      (s) => void player.render(Math.round(s * RATE) - player.position),
    );
    const want = player.onsets();
    expect(want).toHaveLength(NOTES[name]!);
    expect(got.map((g) => [g.at, g.freq])).toEqual(want.map((w) => [w.frame / RATE, w.freq]));
    // (no key is held at the end: nothing of it sounds)
    expect(got.every((g) => g.end !== null && g.end > g.at)).toBe(true);
    expect(through.sounding).toBe(0);
  });

  it('plays a note at the velocity its key was struck at', () => {
    const t = new Through(PROCESSORS.get('Transpose')!);
    t.hold([{ note: 60, velocity: 80 }]);
    expect(t.advance(0.1)).toMatchObject([{ on: true, velocity: 80 }]);
  });

  it('starts at a place in the bar, so its steps fall in with a piece playing', () => {
    // (sixteenths at 120 bpm, begun 0.05 s into the bar: the next is 0.075 s on)
    const t = new Through(PROCESSORS.get('Arpeggiator')!, { from: 0.05 });
    t.hold([{ note: 60, velocity: 100 }], 0.02);
    expect(t.advance(0.3).find((n) => n.at > 0.03 && n.on)!.at).toBeCloseTo(0.075, 3);
  });

  it("takes the piece's bar, its own swing kept: a signature, groups, or a 4/4 as long", () => {
    const text = PROCESSORS.get('Sequencer')!;
    for (const [bar, signature] of [
      [{ pulses: 4, unit: 4, beats: [1, 1, 1, 1], seconds: 2.5 }, '4/4'],
      [{ pulses: 7, unit: 8, beats: [3, 2, 2], seconds: 2 }, '7/8'],
      [{ pulses: 7, unit: 8, beats: [2, 2, 3], seconds: 2 }, '2+2+3/8'],
      [{ pulses: 1, unit: 4, beats: [1], seconds: 3 }, null],
    ] as const) {
      const at = inBar(text, bar);
      expect(at).toContain('swing=16n:free(.5, .5..1)');
      if (signature) expect(at).toContain(`meter("${signature}")`);
      expect(barSeconds(compileSource(at, undefined, { resolve: resolveSeed }))).toBeCloseTo(bar.seconds, 4);
    }
  });

  it('moves its controls by address, a template’s braid too, and leaves out a value that does not compile', () => {
    const text = PROCESSORS.get('Sequencer')!;
    const at = withControls(text, { 'clock/param:by': 2, 'track_gate/braid': '.9 .1', 'track_chance/braid': '0 [[', 'gone/braid': '1' });
    const now = new Map(processorControls(at).map((c) => [c.address, c.spec.braid ?? c.value]));
    expect(now.get('clock/param:by')).toBe(2);
    expect(now.get('track_gate/braid')).toBe('.9 .1');
    expect(now.get('track_chance/braid')).toBe('0!16');
  });
});
