import { setMaxListeners } from 'node:events';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { playKeys, playPads } from './onscreen';
import { Keys, type Hands } from './state/keys.svelte';
import { Piece } from './state/piece.svelte';
import { DRUM_PRESETS } from '@yggi/webmidi/core';
import type { MidiAccess } from '@yggi/webmidi/web';

// The fingers themselves (a finger each, a slide, a lost capture, two fingers on one key) are cell-ui's surface, tested
// there; this is what its notes do on `studio.keys`.

const store = new Map<string, string>();
const page = new EventTarget();
setMaxListeners(0, page);
let cleanups: (() => void)[] = [];
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
  vi.stubGlobal('window', page);
});
afterEach(() => {
  for (const c of cleanups) c();
  cleanups = [];
  vi.unstubAllGlobals();
});

// a pentatonic melody on a sine at C4, and a kit
const SONG = `# Song
&bar step=4
&penta 0 2 4 7 9
&tune over=&penta step=&bar 0 1 2
&lead s=sine loop=C4
&drums step=&bar &bd &hh &sd &hh
&bd note=36 s=sine loop=A1
&sd note=38 s=white
&hh note=42 s=white hpf=7000
&mix map=sample [&tune * &lead, &drums]
`;

/** The real Keys on a piece, with hands that say what they were asked, and the keys' and pads' notes on them. */
function made() {
  const piece = new Piece(SONG);
  const asked: string[] = [];
  let id = 0;
  const hands: Hands = {
    press: (voice, _freq, velocity) => {
      asked.push(`press ${++id} ${voice} v${velocity}`);
      return id;
    },
    release: (i) => void asked.push(`release ${i}`),
    onKeysCut: null,
    rendering: () => null,
    ready: () => {},
  };
  const midi = { access: {} as MidiAccess, drumsFrom: () => DRUM_PRESETS.GM!, hear: () => () => {}, thruOf: () => [], sendTo: () => {} };
  const keys = new Keys(piece, hands, midi);
  cleanups.push(() => keys.dispose());
  // (as KeysDock wires them)
  const piano = playKeys(keys);
  const pads = playPads(keys);
  const on = (note: number, velocity = 100) => ({ note, velocity, on: true });
  const off = (note: number) => ({ note, velocity: 0, on: false });
  return { keys, asked, piano, pads, on, off };
}

describe('the on-screen keys, through studio.keys', () => {
  it('a key struck plays on the armed voice at its velocity, lit until let go', () => {
    const { keys, asked, piano, on, off } = made();
    piano(on(60, 90));
    expect([...keys.held]).toEqual([60]);
    piano(off(60));
    expect(keys.held.size).toBe(0);
    expect(asked).toEqual(['press 1 lead v90', 'release 1']);
  });

  it('a chord: each note let go by itself', () => {
    const { keys, asked, piano, on, off } = made();
    piano(on(60));
    piano(on(64));
    expect([...keys.held].sort()).toEqual([60, 64]);
    piano(off(60));
    expect([...keys.held]).toEqual([64]);
    piano(off(64));
    expect(asked).toEqual(['press 1 lead v100', 'press 2 lead v100', 'release 1', 'release 2']);
  });

  it('the sustain pedal holds what the keys let go, until it lifts', () => {
    const { keys, asked, piano, on, off } = made();
    keys.sustain(true);
    expect(keys.pedal).toBe(true);
    piano(on(60));
    piano(off(60));
    expect(asked).toEqual(['press 1 lead v100']);
    keys.sustain(false);
    expect(keys.pedal).toBe(false);
    expect(asked).toEqual(['press 1 lead v100', 'release 1']);
  });
});

describe('the pads: the kit on channel 10, by General MIDI note', () => {
  it('one pad per member; a pad plays its member, lights it, and lets go', () => {
    const { keys, asked, pads, on, off } = made();
    expect(keys.pads).toEqual([
      { member: 'bd', note: 36 },
      { member: 'hh', note: 42 },
      { member: 'sd', note: 38 },
    ]);
    pads(on(38));
    expect(keys.lit.has('cell:sd')).toBe(true);
    expect(keys.held.size).toBe(0); // (the keyboard's keys don't light from a pad)
    pads(off(38));
    expect(keys.lit.size).toBe(0);
    expect(asked).toEqual(['press 1 sd v100', 'release 1']);
  });

  it('two pads at once, whatever the keys play beside them', () => {
    const { asked, pads, piano, on, off } = made();
    pads(on(36));
    pads(on(42));
    piano(on(60));
    pads(off(36));
    pads(off(42));
    piano(off(60));
    expect(asked).toEqual(['press 1 bd v100', 'press 2 hh v100', 'press 3 lead v100', 'release 1', 'release 2', 'release 3']);
  });

  it('the scale dots follow the armed melody; a kit armed has none', () => {
    const { keys } = made();
    expect([...keys.scale!].filter((n) => n >= 60 && n < 72)).toEqual([60, 62, 64, 67, 69]);
    keys.chosen = 'drums';
    expect(keys.scale).toBeNull();
  });
});
