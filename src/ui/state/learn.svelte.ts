import { untrack } from 'svelte';
import { controlAt, controlPosition } from '@yggi/cells/edit';
import { controlOf } from '../free';
import { knobOf, LOOSE, padValue, readLearned, sameKnob, takeover, type Knob, type Learned, type Takeover } from '../learn';
import { storageKey } from '../../storageKey';
import type { FreeSpec } from '@yggi/cells';
import type { Midi } from './midi.svelte';
import type { Piece } from './piece.svelte';

const KEY = 'cell-studio:midi-learn';
const NO_GAPS: ReadonlyMap<string, number> = new Map();
/** How long a title must rest (ms) before the bindings follow it: a title half typed leaves nothing behind. */
const RENAMED_AFTER = 800;

/**
 * Run once at the next frame, or after 50 ms if no frame comes first; in a hidden tab (which draws no frames, while MIDI
 * keeps arriving) after about a frame's time. A knob behind a DAW or on another tab keeps moving its control.
 */
export function soon(run: () => void, frame: (run: () => void) => void = (f) => requestAnimationFrame(f), hidden = () => typeof document !== 'undefined' && document.hidden): void {
  let done = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const once = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    run();
  };
  if (hidden()) {
    timer = setTimeout(once, 16);
    return;
  }
  frame(once);
  if (!done) timer = setTimeout(once, 50);
}

/** Which piece is open: what a wait for a knob, a gap and a takeover belong to. */
interface Scope {
  title: string;
  opened: number;
}

/**
 * MIDI learn: a controller's knob, fader or pad moves a free() as its slider does (`piece.hold`). Learn a control and
 * the next control change or note binds to it; bindings are this browser's, kept by piece title and the free()'s place
 * (`learn.ts`), so they survive edits elsewhere in the code, and Stop or Keep (they bind, they hold nothing). Editing
 * the title in place carries them to the new one once it has rested (a title that has bindings of its own keeps them). A knob
 * takes over softly (it moves the value once it reaches it), and a fast knob holds at most once a frame per control,
 * since each hold compiles the piece again (`soon`: a hidden tab too). A wait for a knob, a gap and a takeover belong to
 * the piece open (its title, and `opened`, the library's count of pieces opened): another piece, a renamed one, or the
 * MIDI input gone ends them. `dispose` when it goes.
 */
export class Learn {
  // the control waiting for a knob: its place, and the piece and the MIDI it waits in
  #learning = $state.raw<{ place: string; scope: Scope; access: Midi['access']; input: string } | null>(null);
  // the gaps a slider shows, and the piece they're in
  #gaps = $state.raw<{ scope: Scope; at: ReadonlyMap<string, number> }>({ scope: { title: '', opened: -1 }, at: NO_GAPS });

  #kept = $state.raw<Learned>(readLearned(null));
  #piece: Piece;
  #midi: Pick<Midi, 'access' | 'inPortId' | 'hear' | 'echo' | 'reaches'>;
  #frame: (run: () => void) => void;
  #opened: () => number;
  #stop: () => void;
  // the piece the takeovers and the pending values are in
  #session: Scope = { title: '', opened: -1 };
  // soft takeover by place (this session's: a knob's place isn't worth keeping)
  #takeover = new Map<string, Takeover>();
  // the values a knob moved this frame, by place: held once, at the frame
  #pending = new Map<string, number>();
  #scheduled = false;

  constructor(
    piece: Piece,
    midi: Pick<Midi, 'access' | 'inPortId' | 'hear' | 'echo' | 'reaches'>,
    {
      frame = (run) => soon(run),
      opened = () => 0,
      later = (run) => {
        const t = setTimeout(run, RENAMED_AFTER);
        return () => clearTimeout(t);
      },
    }: { frame?: (run: () => void) => void; opened?: () => number; later?: (run: () => void) => () => void } = {},
  ) {
    this.#piece = piece;
    this.#midi = midi;
    this.#frame = frame;
    this.#opened = opened;
    try {
      this.#kept = readLearned(localStorage.getItem(storageKey(KEY)));
    } catch {
      // (no storage here: nothing was kept)
    }
    // a title edited in place: its bindings follow once the title has rested (each keystroke starts the wait afresh)
    this.#later = later;
    const watch = $effect.root(() => {
      $effect(() => {
        this.#scope();
        untrack(() => this.titleChanged());
      });
    });
    const hear = midi.hear((data, source) => this.#heard(data, source));
    this.#stop = () => (hear(), watch(), this.#waiting?.());
  }

  dispose(): void {
    this.#stop();
    this.#listenForEscape(false);
  }

  /** Whether there is MIDI to learn from: access, and an input chosen. */
  get connected(): boolean {
    return this.#midi.access !== null && this.#midi.inPortId !== 'none';
  }

  /** The place of the control waiting for a knob, or null (none since another piece opened, or the input went). */
  get learning(): string | null {
    const l = this.#learning;
    return l && sameScope(l.scope, this.#scope()) && l.access === this.#midi.access && l.input === this.#midi.inPortId && this.connected ? l.place : null;
  }

  /** Where a knob is that hasn't caught its control's value yet (0..1), by place: the gap a slider shows. */
  get gaps(): ReadonlyMap<string, number> {
    return sameScope(this.#gaps.scope, this.#scope()) ? this.#gaps.at : NO_GAPS;
  }

  /** The knobs learned for the open piece, by place. */
  get bindings(): Readonly<Record<string, Knob>> {
    const key = this.#key();
    return Object.hasOwn(this.#kept.pieces, key) ? this.#kept.pieces[key]! : {};
  }

  /**
   * The controllers of the open piece's knobs that an echo can't reach: no output port has the name of the input they
   * were learned from (most controllers are an input and an output of one name). The page says so.
   */
  get unreachable(): string[] {
    return [...new Set(Object.values(this.bindings).flatMap((k) => (k.kind === 'cc' && k.from !== undefined && !this.#midi.reaches(k.from) ? [k.from] : [])))];
  }

  /** Whether a slider moved by hand sends its knob's CC back to its controller (a motor fader, an LED ring follows). Off unless asked for. */
  get echo(): boolean {
    return this.#kept.echo;
  }
  set echo(on: boolean) {
    this.#save({ ...this.#kept, echo: on });
  }

  /** Where a free() is, as bindings name it ('' if it isn't in the piece). */
  placeOf(spec: Pick<FreeSpec, 'span'>): string {
    return controlOf(this.#piece.controls, spec)?.address ?? '';
  }

  /** Wait for a knob for the control at a place (Esc, or `cancel`, stops waiting); asked again, stop waiting. */
  learn(place: string): void {
    this.#fresh();
    const on = this.learning !== place && !!place && this.connected;
    this.#learning = on ? { place, scope: this.#scope(), access: this.#midi.access, input: this.#midi.inPortId } : null;
    this.#listenForEscape(on);
  }

  cancel(): void {
    this.#learning = null;
    this.#listenForEscape(false);
  }

  /** A control that goes (its sheet closed, its row gone): if it's the one waiting for a knob, stop waiting. */
  release(place: string): void {
    if (this.#learning?.place === place) this.cancel();
  }

  /** Let go of the knob learned for a place. */
  forget(place: string): void {
    this.#fresh();
    const { [place]: _gone, ...rest } = this.bindings;
    this.#bind(rest);
    this.#takeover.delete(place);
    this.#gap(place, null);
  }

  /** Let go of every knob learned for the open piece. */
  forgetAll(): void {
    this.#bind({});
    this.#takeover.clear();
    this.#gaps = { scope: this.#scope(), at: NO_GAPS };
  }

  /** A control moved by hand (its slider or keypad): send its CC back if asked to, and the knob is where it is now. */
  moved(spec: FreeSpec, value: number): void {
    if (!this.echo) return;
    this.#fresh();
    const control = controlOf(this.#piece.controls, spec);
    const place = control?.address ?? '';
    const knob = this.bindings[place];
    if (!control || knob?.kind !== 'cc') return;
    const at = controlPosition(control, value);
    this.#midi.echo(knob.from, [0xb0 | knob.channel, knob.number, Math.round(at * 127)]);
    this.#takeover.set(place, { knob: at, set: null });
    this.#gap(place, null);
  }

  /**
   * Whether a message is MIDI learn's, so the keys leave it alone (state/keys.svelte.ts): any control change or note-on
   * while a control waits for a knob, else a knob learned in the open piece that moves its control (a CC bound, a pad
   * within its control's choices). Asked after learn has heard it, so a knob bound by this very message is learn's.
   */
  claims(data: ArrayLike<number>): boolean {
    const m = knobOf(data);
    if (!m) return false;
    if (this.learning !== null) return true;
    const controls = this.#piece.controls;
    return this.#bound({ kind: m.kind, channel: m.channel, number: m.number }).some(([place, bound]) => {
      const c = controlAt(controls, place);
      return !!c && c.scale !== 'text' && (m.kind === 'cc' || padValue(c, bound.number, m.number) !== null);
    });
  }

  #heard(data: ArrayLike<number>, source = ''): void {
    const m = knobOf(data);
    if (!m) return;
    this.#fresh();
    const knob: Knob = { kind: m.kind, channel: m.channel, number: m.number, ...(source ? { from: source } : {}) };
    const place = this.learning;
    if (place !== null) {
      const others = Object.entries(this.bindings).filter(([p, k]) => p !== place && !sameKnob(k, knob));
      this.#bind({ ...Object.fromEntries(others), [place]: knob });
      // (the knob turned to learn it is where it is: it takes over from there)
      this.#takeover.set(place, { knob: m.kind === 'cc' ? m.value / 127 : null, set: null });
      this.cancel();
      return;
    }
    const controls = this.#piece.controls;
    for (const [place, bound] of this.#bound(knob)) {
      const c = controlAt(controls, place);
      if (!c || c.scale === 'text') continue;
      if (m.kind === 'note') {
        const v = padValue(c, bound.number, m.number);
        if (v !== null) this.#hold(place, v);
        continue;
      }
      const now = this.#pending.get(place) ?? c.value;
      const r = takeover(c, this.#takeover.get(place) ?? LOOSE, m.value / 127, now);
      this.#takeover.set(place, r.state);
      if (r.value === null) this.#gap(place, m.value / 127);
      else {
        this.#gap(place, null);
        this.#hold(place, r.value);
      }
    }
  }

  // the controls a knob moves: the ones it was learned for; a pad that wasn't learned, the nearest pad learned below it
  // on its channel (whose control's next choices it picks: `padValue`)
  #bound(knob: Knob): [string, Knob][] {
    const all = Object.entries(this.bindings);
    const exact = all.filter(([, k]) => sameKnob(k, knob));
    if (exact.length || knob.kind === 'cc') return exact;
    const below = all.filter(([, k]) => k.kind === 'note' && k.channel === knob.channel && k.number < knob.number).sort((a, b) => b[1].number - a[1].number);
    return below.slice(0, 1);
  }

  // hold at the next frame: the last value a knob sent before it, once
  #hold(place: string, v: number): void {
    this.#pending.set(place, v);
    if (this.#scheduled) return;
    this.#scheduled = true;
    this.#frame(() => this.#flush());
  }

  #flush(): void {
    this.#scheduled = false;
    // (a value a knob moved in a piece since closed is dropped)
    this.#fresh();
    const pending = [...this.#pending];
    this.#pending.clear();
    for (const [place, v] of pending) {
      const c = controlAt(this.#piece.controls, place);
      if (c) this.#piece.hold(c.spec, v);
    }
    // the value as it reads back now (written in the code it's rounded as the code writes it): a knob that set it holds it
    for (const [place] of pending) {
      const t = this.#takeover.get(place);
      const now = controlAt(this.#piece.controls, place)?.value;
      if (t && now !== undefined) this.#takeover.set(place, { ...t, set: now });
    }
  }

  #gap(place: string, at: number | null): void {
    if (at === null ? !this.gaps.has(place) : this.gaps.get(place) === at) return;
    const gaps = new Map(this.gaps);
    if (at === null) gaps.delete(place);
    else gaps.set(place, at);
    this.#gaps = { scope: this.#scope(), at: gaps };
  }

  #scope(): Scope {
    return { title: this.#piece.title, opened: this.#opened() };
  }

  // another piece open (or this one renamed) since a knob last moved: what was this session's goes
  #fresh(): void {
    const now = this.#scope();
    if (!sameScope(this.#session, now)) {
      this.#session = now;
      this.#takeover.clear();
      this.#pending.clear();
      if (this.#gaps.at.size) this.#gaps = { scope: now, at: NO_GAPS };
    }
    if (this.#learning && this.learning === null) this.cancel();
  }

  // the title the open piece's bindings are kept under: the title it was opened with until an edit of it has rested
  // (then they move to the new one); a title that has bindings of its own keeps them
  #home: Scope = { title: '', opened: -1 };
  #key(): string {
    const s = this.#scope();
    const { pieces } = this.#kept;
    const renamed = s.opened === this.#home.opened && s.title !== this.#home.title;
    return renamed && Object.hasOwn(pieces, this.#home.title) && !Object.hasOwn(pieces, s.title) ? this.#home.title : s.title;
  }

  #later: (run: () => void) => () => void;
  // stops the wait for the title to rest
  #waiting: (() => void) | null = null;

  /**
   * The title changed, or another piece opened (an effect calls it; so do the tests, as node runs no effects): carry the
   * bindings to the new title, but only after it has rested, so a title half typed leaves nothing behind.
   */
  titleChanged(): void {
    this.#waiting?.();
    this.#waiting = null;
    const s = this.#scope();
    if (s.opened !== this.#home.opened) this.#home = s;
    if (s.title === this.#home.title) return;
    if (!Object.hasOwn(this.#kept.pieces, this.#home.title)) {
      this.#home = s;
      return;
    }
    this.#waiting = this.#later(() => {
      this.#waiting = null;
      const { [this.#home.title]: mine, ...others } = this.#kept.pieces;
      if (mine && !Object.hasOwn(others, s.title) && sameScope(this.#scope(), s)) this.#save({ ...this.#kept, pieces: { ...others, [s.title]: mine } });
      this.#home = s;
    });
  }

  #bind(places: Record<string, Knob>): void {
    const key = this.#key();
    const { [key]: _old, ...others } = this.#kept.pieces;
    this.#save({ ...this.#kept, pieces: Object.keys(places).length ? { ...others, [key]: places } : others });
  }

  #save(kept: Learned): void {
    this.#kept = kept;
    try {
      localStorage.setItem(storageKey(KEY), JSON.stringify(kept));
    } catch {
      // (private window, or full: it's only not kept)
    }
  }

  // Esc stops waiting for a knob, before anything else hears it (a cell's sheet would close)
  readonly #onKey = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return;
    // (a wait that ended unseen, another piece opened or the input gone, lets Esc through)
    this.#fresh();
    if (this.learning === null) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    this.cancel();
  };
  #listenForEscape(on: boolean): void {
    if (typeof window === 'undefined') return;
    if (on) window.addEventListener('keydown', this.#onKey, true);
    else window.removeEventListener('keydown', this.#onKey, true);
  }
}

function sameScope(a: Scope, b: Scope): boolean {
  return a.title === b.title && a.opened === b.opened;
}
