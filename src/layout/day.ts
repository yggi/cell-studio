/**
 * A day's law as a show plugin's view carries it (`PluginView.law`, the sun's): read from the law's own fills, through
 * the plugin interface every plugin-fragment answers (cells decision 085), not from its code. A law whose fills are a
 * `mode` and a `tonic` per key and a `block` mark per block (`fiveto12`'s) has a day; any other has none. So the view is
 * the same for the law built in, run in-process, as for its WASM port in a worker (#691 rung 4).
 */
import { lawAt } from '@yggi/cells/inspect';
import { NOTE_NAMES, SCALES } from '@yggi/cells/library';

type Law = NonNullable<ReturnType<typeof lawAt>>;

/** A day's law as data, for a view of it (the shape `fiveto12`'s `dayLaw` gave, kept: a user's show plugin reads it). */
export interface DayLaw {
  /** Where its day begins, in seconds of the clock's day (11:55 is 42 900). */
  readonly start: number;
  readonly blockSeconds: number;
  readonly keySeconds: number;
  /** The church modes, in the order `blocks[].mode` numbers them: Ionian 0 … Locrian 6. */
  readonly modeNames: readonly string[];
  /** Each block's name, its mode's aside (`the false zenith`). */
  readonly blockNames: readonly string[];
  /** Each block's mode, and how bright it is: Lydian 1 … Locrian 0. */
  readonly blocks: readonly { readonly mode: number; readonly brightness: number }[];
  /** Each key's tonic (0 = C), block by block. */
  readonly tonics: readonly (readonly number[])[];
  readonly noteNames: readonly string[];
}

const MODES = ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'];
/** How high a mode sits: the sum of its degrees above its tonic. A mode one step brighter raises one degree a semitone. */
const height = (mode: string): number => {
  let at = 0;
  let sum = 0;
  for (const s of SCALES[mode]!.steps.slice(0, -1)) sum += at += s;
  return sum;
};
const LOWEST = Math.min(...MODES.map(height));
const SPAN = Math.max(...MODES.map(height)) - LOWEST;

const LETTERS: Readonly<Record<string, number>> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** A tonic as the wire grammar spells it (`C`, `F#`, `Ab`) as a pitch class, or null. */
function pitchClass(name: string): number | null {
  const m = /^([A-G])(#*|b*)$/.exec(name);
  if (!m) return null;
  const alter = m[2]!.startsWith('#') ? m[2]!.length : -m[2]!.length;
  return (((LETTERS[m[1]!]! + alter) % 12) + 12) % 12;
}

/** Seconds of a day from a clock time as `anchor=` writes it (11.55: 11:55). */
const ofDay = (h: number) => Math.floor(h) * 3600 + Math.round((h % 1) * 100) * 60;

/** The day of the law that reads the clock `cell`, from its fills; null where none reads it, or it has no day. */
export function dayOf(law: Law | null): DayLaw | null {
  if (!law) return null;
  const { mode, tonic, block } = law.fills;
  if (!mode?.lap || !tonic?.lap || !block?.lap || !block.mark || mode.lap !== tonic.lap || block.lap % tonic.lap) return null;
  const read = (fill: string, lap: number): string | null => {
    const answer = law.fill(fill, lap, {});
    return typeof answer === 'string' ? answer.trim() : null;
  };
  const keys = block.lap / tonic.lap;
  const blocks = Math.round(law.cycle / block.lap);
  const modes = Array.from({ length: blocks }, (_, b) => MODES.indexOf(read('mode', b * keys) ?? ''));
  const tonics = Array.from({ length: blocks }, (_, b) => Array.from({ length: keys }, (__, k) => pitchClass(read('tonic', b * keys + k) ?? '')));
  const labels = Array.from({ length: blocks }, (_, b) => read('block', b));
  if (modes.some((m) => m < 0) || tonics.some((row) => row.some((t) => t === null)) || labels.some((l) => l === null)) return null;
  const modeNames = MODES.map((m) => SCALES[m]!.name);
  return {
    start: ofDay(law.origin),
    blockSeconds: block.lap * law.stepSeconds,
    keySeconds: tonic.lap * law.stepSeconds,
    modeNames,
    // (a block's label names its mode first, `Ionian · the false zenith`: the view gives the mode apart)
    blockNames: labels.map((l, b) => l!.replace(new RegExp(`^${modeNames[modes[b]!]} · `), '')),
    blocks: modes.map((m) => ({ mode: m, brightness: (height(MODES[m]!) - LOWEST) / SPAN })),
    tonics: tonics as number[][],
    noteNames: [...NOTE_NAMES],
  };
}
