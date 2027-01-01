/**
 * A processor over the keys (#784): one of cells' processors of events (`docs/language/processors.md`) between the keys
 * and the voice they play. The keys held are written into its `&in` (`withHeldNotes`, cells decision 128) and it runs on
 * a cells player of its own, never heard: only the notes that player starts and lets go are read (`onsets`, `released`),
 * and the page presses them on the armed voice. So a takeover, a tie, a led chord and a figure started again are cells'
 * own, note for note what a native vector holds. Pure: its seconds are its own, from 0, and the caller places them.
 */
import { compileSource, createPlayer, resolveSeed } from '@yggi/cells';
import { controlsOf, withHeld, withHeldNotes, type Control } from '@yggi/cells/edit';
import { barSeconds } from '../session/follow';
import page from '../../node_modules/@yggi/cells/docs/language/processors.md?raw';

/** The processors the keys dock offers: every one of cells' page that plays over the keys held, by its heading. */
export const PROCESSORS: ReadonlyMap<string, string> = new Map(
  page
    .split(/^## /m)
    .slice(1)
    .flatMap((part) => {
      // (over the keys: it reads the stack held, `&in`, and plays out as MIDI. Lanes takes `&in` and reads only its level:
      // a device's track, the same notes whatever keys are held)
      const text = [...part.matchAll(/```cells\n([\s\S]*?)```/g)]
        .map((m) => m[1]!)
        .find((c) => /^&in\b/m.test(c) && /^&(?!in\b|keys from\b).*&in\b/m.test(c) && /map=midi/.test(c));
      return text ? [[part.split('\n')[0]!.trim(), text] as const] : [];
    }),
);

const compiled = (text: string) => compileSource(text, undefined, { resolve: resolveSeed });

/**
 * A processor's controls (its `free()`s), as cells names them, but those only its own voice's controllers read
 * (`cc74=&cutoff`): the armed voice sounds its notes, so they would move nothing.
 */
export function processorControls(text: string): Control[] {
  const unheard = new Set([...text.matchAll(/\scc\d+=&(\w+)/g)].map((m) => m[1]!));
  return controlsOf(compiled(text), text).filter((c) => !unheard.has(c.cell));
}

/**
 * A processor's text with some of its controls moved, by address; an address it doesn't have is left out, and so is a
 * value it doesn't compile with (a braid half typed).
 */
export function withControls(text: string, values: Readonly<Record<string, number | string>>): string {
  const r = compiled(text);
  const moved = controlsOf(r, text).filter((c) => Object.hasOwn(values, c.address));
  const write = (cs: readonly Control[]) => (cs.length ? withHeld(text, r, new Map(cs.map((c) => [c.index, values[c.address]!] as const))) : text);
  const whole = write(moved);
  if (compiled(whole).ok) return whole;
  return write(moved.filter((c) => compiled(write([c])).ok));
}

/** A bar as a piece has it: its pulses, its note value, its beats in pulses, and how long it lasts (seconds). */
export interface Bar {
  readonly pulses: number;
  readonly unit: number;
  readonly beats: readonly number[];
  readonly seconds: number;
}

/**
 * A processor's text in a piece's bar: its `&bar`'s signature and tempo, its own swing kept. A bar no signature writes
 * (levels by hand) is a 4/4 as long.
 */
export function inBar(text: string, { pulses, unit, beats, seconds }: Bar): string {
  const bpm = (n: number) => +((60 * n) / seconds).toFixed(6);
  for (const signature of [`${pulses}/${unit}`, `${beats.join('+')}/${unit}`]) {
    const at = text.replace(METER, `&bar meter("${signature}") step=${bpm(beats.length)}bpm`);
    const r = compiled(at);
    if (r.ok && r.cells.get('bar')?.meter?.beats.join() === beats.join() && Math.abs((barSeconds(r) ?? 0) - seconds) < 1e-4) return at;
  }
  return text.replace(METER, `&bar meter("4/4") step=${bpm(4)}bpm`);
}
const METER = /^&bar meter\("[^"]*"\) step=\S+/m;

/** A key held: its MIDI note and velocity (1 … 127). */
export interface HeldKey {
  readonly note: number;
  readonly velocity: number;
}

/** A note a processor starts or lets go: `at` its seconds. A note let go is the earliest still sounding at its frequency. */
export type Turn =
  { readonly at: number; readonly on: true; readonly freq: number; readonly velocity: number } | { readonly at: number; readonly on: false; readonly freq: number };

/** The rate its player counts frames at, and how many it lays at once: how late a key can take it over (5.3 ms). */
const RATE = 48000;
const WINDOW = 256;

export class Through {
  #player;
  #text: string;
  #from: number;
  #keys: readonly HeldKey[] = [];
  /** The ends of the notes started, not reached yet. */
  #ends: { readonly frame: number; readonly freq: number }[] = [];

  /** `from`: where in its own time it starts (a place in the bar), so its clock falls in with a piece playing. */
  constructor(text: string, { from = 0, window = WINDOW }: { readonly from?: number; readonly window?: number } = {}) {
    this.#text = text;
    this.#from = from;
    this.#player = createPlayer({ sampleRate: RATE, window, probe: true, compile: { resolve: resolveSeed } });
    this.#load();
  }

  /** Its seconds worked out so far. */
  get at(): number {
    return this.#player.position / RATE;
  }

  #load(at = this.at): void {
    const text = withHeldNotes(
      this.#text,
      this.#keys.map((k) => k.note),
      this.#keys.map((k) => k.velocity),
      { into: 'in' },
    );
    // (a load before anything is worked out takes the place of the one that began it)
    this.#player.load(text, at, at === 0 && this.#from ? { from: this.#from } : {});
  }

  /** The keys held from `at` on (now where left out), in the order struck. */
  hold(keys: readonly HeldKey[], at = this.at): void {
    this.#keys = keys;
    this.#load(at);
  }

  /** Its text from now on (a control moved): its beat kept. */
  set text(text: string) {
    if (text === this.#text) return;
    this.#text = text;
    this.#load();
  }

  /** On to `to` seconds: the notes it starts and lets go on the way, in order (at one moment, those let go first). */
  advance(to: number): Turn[] {
    const until = Math.round(to * RATE);
    if (until <= this.#player.position) return [];
    this.#player.render(until - this.#player.position);
    const turns: { frame: number; turn: Turn }[] = [];
    for (const o of this.#player.onsets()) {
      // (its level is its keys' on the square law, as a velocity's is)
      const velocity = Math.min(127, Math.max(1, Math.round(127 * Math.sqrt(o.level))));
      turns.push({ frame: o.frame, turn: { at: o.frame / RATE, on: true, freq: o.freq, velocity } });
      if (o.end !== null) this.#ends.push({ frame: o.end, freq: o.freq });
    }
    // (a lasting note, stepped by the keys held, ends where the player lets it go, long before its written end)
    for (const r of this.#player.released()) {
      const i = this.#ends.findIndex((e) => e.frame > r.frame && Math.abs(1200 * Math.log2(e.freq / r.freq)) < 1);
      if (i >= 0) this.#ends[i] = { ...this.#ends[i]!, frame: r.frame };
    }
    const due = this.#ends.filter((e) => e.frame <= until);
    this.#ends = this.#ends.filter((e) => e.frame > until);
    for (const e of due) turns.push({ frame: e.frame, turn: { at: e.frame / RATE, on: false, freq: e.freq } });
    return turns.sort((a, b) => a.frame - b.frame || Number(a.turn.on) - Number(b.turn.on)).map((t) => t.turn);
  }

  /** How many of its notes sound where it is. */
  get sounding(): number {
    return this.#ends.length;
  }
}
