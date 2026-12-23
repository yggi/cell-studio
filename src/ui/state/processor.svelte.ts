import type { CompileResult, Shifts } from '@yggi/cells';
import type { Control } from '@yggi/cells/edit';
import { clocking } from '@yggi/cells/inspect';
import { mainMeter } from '@yggi/cells/midi';
import { storageKey } from '../../storageKey';
import type { Bar, HeldKey, Through } from '../../audio/through';

const KEY = 'cell-studio:processor';

/** The processors the keys can play through, as cells' page heads them (`PROCESSORS` in audio/through.ts, its text: loaded with the first chosen). */
export const PROCESSOR_NAMES = ['Scale lock', 'Chords', 'Transpose', 'Arpeggiator', 'Sequencer', 'Euclid'] as const;
export type ProcessorName = (typeof PROCESSOR_NAMES)[number];

/** A control's name in the dock: its own where the text names it, a braid's or a value's its cell's, any other with its cell's before it. */
export function controlName(c: Control): string {
  const cell = c.cell.replaceAll('_', ' ');
  if (c.spec.label) return c.label;
  return c.key === 'braid' || c.key === 'value' ? cell : c.key === 'by' ? `${cell} rate` : c.label === cell ? cell : `${cell} ${c.label}`;
}

type Values = Readonly<Record<string, number | string>>;
/** What this browser keeps: the processor chosen, and each one's controls moved, by address. */
type Stored = { readonly name: ProcessorName | null; readonly values: Readonly<Partial<Record<ProcessorName, Values>>> };

function load(): Stored {
  try {
    const kept = JSON.parse(localStorage.getItem(storageKey(KEY)) ?? 'null') as Partial<Stored> | null;
    const values = kept?.values && typeof kept.values === 'object' ? kept.values : {};
    return { name: PROCESSOR_NAMES.find((n) => n === kept?.name) ?? null, values };
  } catch {
    return { name: null, values: {} };
  }
}

/** How often its notes are worked out while it plays (ms), and how far ahead of what is being rendered (seconds): past a late timer and the way to the worker. */
const EVERY = 10;
const AHEAD = 0.03;
/** How far its bar may be from the piece's before it starts again in step (seconds): a seek, a tempo moved, Play. */
const APART = 0.02;

/** Where its notes sound: the player's second being rendered and the piece's there, and a note on and off at a player's second. */
export interface Sounds {
  rendering(): { readonly at: number; readonly piece: number | null } | null;
  ready(): void;
  on(freq: number, velocity: number, at: number): number | null;
  off(id: number, at?: number): void;
}

/**
 * A processor between the keys and the armed voice (#784): cells' Scale lock, Chords, Transpose, Arpeggiator, Sequencer
 * or Euclid, played over the keys held (`audio/through.ts`) in the piece's bar and tempo, in step with it while it plays
 * and from the bar's start at the first key while it stands. It is the player's own setting, not the piece's: the code is
 * unchanged. Its controls and which one is chosen are kept in this browser.
 */
export class Processor {
  #kept = $state.raw<Stored>(load());
  #module = $state.raw<typeof import('../../audio/through') | null>(null);
  #keys: readonly HeldKey[] = [];
  #run: { readonly through: Through; readonly base: number; readonly from: number; readonly bar: Bar | null; readonly text: string } | null = null;
  // its notes sounding: what plays each, by its frequency, the earliest first
  #on: { readonly freq: number; readonly id: number }[] = [];
  #timer: ReturnType<typeof setInterval> | null = null;

  readonly #page = $derived(this.name ? (this.#module?.PROCESSORS.get(this.name) ?? null) : null);
  /** Its text with its controls where they were moved to; null while none is chosen, or its text is being loaded. */
  readonly text = $derived(this.#page && this.name ? this.#module!.withControls(this.#page, this.#kept.values[this.name] ?? {}) : null);
  /** Its controls as they stand. */
  readonly controls = $derived<readonly Control[]>(this.text ? this.#module!.processorControls(this.text) : []);

  constructor(
    private readonly piece: { readonly program: CompileResult; readonly shifts: Shifts },
    private readonly sounds: Sounds,
  ) {
    if (this.name) void this.#fetch();
  }

  /** The one chosen, or null: the keys play the voice themselves. */
  get name(): ProcessorName | null {
    return this.#kept.name;
  }
  choose(name: ProcessorName | null): void {
    this.cut();
    this.#save({ ...this.#kept, name });
    if (name) void this.#fetch();
  }

  /** Move a control, by its address. A braid it can't read leaves it as it was. */
  set(address: string, value: number | string): void {
    if (!this.name) return;
    this.#save({ ...this.#kept, values: { ...this.#kept.values, [this.name]: { ...this.#kept.values[this.name], [address]: value } } });
    this.#tick();
  }
  /** Every control back where cells has it. */
  reset(): void {
    if (!this.name) return;
    this.#save({ ...this.#kept, values: { ...this.#kept.values, [this.name]: {} } });
    this.#tick();
  }
  /** Whether a control has been moved. */
  get moved(): boolean {
    return !!this.name && Object.keys(this.#kept.values[this.name] ?? {}).length > 0;
  }

  /** The keys held now, in the order struck. */
  hold(keys: readonly HeldKey[]): void {
    if (!keys.length && !this.#run && !this.#keys.length) return;
    this.#keys = keys;
    this.#run?.through.hold(keys);
    this.#timer ??= setInterval(() => this.#tick(), EVERY);
    this.#tick();
  }

  /** Every note of it let go now, and no key held. */
  cut(): void {
    if (this.#timer !== null) clearInterval(this.#timer);
    this.#timer = null;
    this.#keys = [];
    this.#run = null;
    this.#silence();
  }

  #silence(at?: number): void {
    for (const n of this.#on) this.sounds.off(n.id, at);
    this.#on = [];
  }

  async #fetch(): Promise<void> {
    this.#module ??= await import('../../audio/through');
  }

  /** The piece's bar at its second `at`, and how far into it that is (seconds); null for a piece with no meter. */
  #barAt(at: number): { readonly bar: Bar; readonly into: number } | null {
    const { program, shifts } = this.piece;
    const name = program.ok ? mainMeter(program)?.cell : undefined;
    const cell = name === undefined ? undefined : program.cells.get(name);
    if (!cell?.clock || !cell.meter) return null;
    const steps = cell.meter.levels.length;
    const map = clocking(program, shifts).map(cell.clock);
    const n = Math.floor(map.stepAt(at) / steps + 1e-6);
    const [from, to] = [map.q(n * steps), map.q((n + 1) * steps)];
    const { pulses, unit, beats } = cell.meter;
    return to - from > 0.01 ? { bar: { pulses, unit, beats, seconds: to - from }, into: Math.max(0, at - from) } : null;
  }

  #tick(): void {
    if (this.#timer === null) return;
    // (let go before it could start)
    if (!this.#keys.length && !this.#run) return this.cut();
    const text = this.text;
    const now = this.sounds.rendering();
    // (the shell still waking, or its text on its way: the keys wait with it)
    if (!now) return this.sounds.ready();
    if (!text || !this.#module) return;
    const place = this.#barAt(now.piece ?? 0);
    let run = this.#run;
    if (run && place && now.piece !== null) {
      const own = (run.from + now.at - run.base) % place.bar.seconds;
      const apart = Math.abs(own - place.into);
      const same = !!run.bar && Math.abs(run.bar.seconds - place.bar.seconds) < 1e-4 && run.bar.pulses === place.bar.pulses;
      if (!same || Math.min(apart, place.bar.seconds - apart) > APART) run = null;
    }
    if (!run) {
      this.#silence(now.at);
      const from = place && now.piece !== null ? place.into : 0;
      const bar = place?.bar ?? null;
      const through = new this.#module.Through(bar ? this.#module.inBar(text, bar) : text, { from });
      through.hold(this.#keys);
      this.#run = run = { through, base: now.at, from, bar, text };
    } else if (run.text !== text) {
      run.through.text = run.bar ? this.#module.inBar(text, run.bar) : text;
      this.#run = run = { ...run, text };
    }
    for (const t of run.through.advance(now.at + AHEAD - run.base)) {
      const at = run.base + t.at;
      if (t.on) {
        const id = this.sounds.on(t.freq, t.velocity, at);
        if (id !== null) this.#on.push({ freq: t.freq, id });
        continue;
      }
      const i = this.#on.findIndex((n) => n.freq === t.freq);
      if (i >= 0) this.sounds.off(this.#on.splice(i, 1)[0]!.id, at);
    }
    // (nothing held and nothing left sounding: it rests until the next key)
    if (!this.#keys.length && !this.#on.length) this.cut();
  }

  #save(kept: Stored): void {
    this.#kept = kept;
    try {
      localStorage.setItem(storageKey(KEY), JSON.stringify(kept));
    } catch {
      // (private window, or full: it's only not kept)
    }
  }
}
