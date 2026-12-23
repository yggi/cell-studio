/**
 * The player: cells' live player (yggi/cells decision 124's host shell, #755), the piece's text compiled and rendered in
 * a worker, its blocks played by a worklet: the transport's three states, edits that keep the beat, keys, held free()s
 * (they are in the text it loads), the five hands (decision 138), and the live views, which read the shell's taps
 * (decision 133).
 *
 * MIDI out (`sink`) is fed from the piece's plan here on the page, its windows on the context's clock where the shell's
 * are heard. A followed session (`feed`) and a turntable turned while stopped (`scroll`) lay their notes into the shell
 * (decision 141): the session's texts loaded fed, each window laid where the page's clock says it is heard.
 */
import { HANDS_RING, createLivePlayer, type LivePlayer, type ShellHeardOnset, type ShellTapFrame, type ShellTapReading } from '@yggi/cells/web';
import { eventsBetween, keepBeat, retime, type Plan } from '@yggi/cells';
import { clocking, tapeMotion } from '@yggi/cells/inspect';
import { transportClock } from './clock.svelte';
import { transition, type TransportEvent, type TransportState } from './transport';
import { onFrames } from '@yggi/cell-ui/web';
import { heardLatency, readTuning, watchCapacity, type AudioInfo } from './device';
import { DEFAULT_TUNING, type Tuning } from './tuning';
import { noteStats } from './stats';
import { bodyTunings, resonanceIn } from './bodies';
import { LocalEngine, type MineMessage, type PieceSource } from './engine';
import { FEED_EVERY, FEED_LEAD, SWITCH_LEAD, type BarLaid, type Feed, type NoteSink } from './feed';
import type { LiveSource } from './live';

/** After a piece's end, how long its last notes ring before the transport stops (as player.ts). */
const TAIL = 2.5;
/** What a view's tap reads besides its levels: a scope's waveform, and a spectrum fine enough for the waterfall. */
const WAVE = 2048;
const SPECTRUM = 8192;
const SMOOTHING = 0.5;
/** The scope's spectrum (`spectrum`), in bins: 1024 (a scope's resolution), each the loudest of the tap's it spans. */
const SCOPE_BINS = 1024;
/** Tap readings a second: as often as the live views are drawn (`onFrames`' 40 ms), not the shell's 30. */
const TAP_HZ = 25;
/** How long one reading of where the player is heard serves the views (ms): a frame's work, not one a view. */
const HEARD_FOR = 4;
/** A tap no view has read for this long (ms) is closed: what the graph shows changes as it scrolls and folds. */
const UNREAD_MS = 3000;
/** Onsets kept a voice, for `note`: its latest started. */
const NOTES_KEPT = 8;
/** How many of the latest periods say where the player is heard (`heardNow`): a second of them. */
const OFFSETS_KEPT = 30;
/** MIDI out's windows (code seconds), and how far ahead of what is heard they are sent (seconds). */
const MIDI_WINDOW = 0.25;
const MIDI_LEAD = 0.3;
/**
 * How long Play waits before the piece's first frame while MIDI out has an output (seconds), so the first notes go out ahead of
 * their time (#780); and the longest it waits for the worklet to say where it stands, without which none are sent (ms).
 */
const MIDI_START = 0.1;
const CLOCK_WAIT = 250;
/** C4, the key `press` counts its semitones from. */
const C4 = 261.6256;
/** How many of the latest bars a feed laid are kept (`barsLaid`): minutes of them, for measuring from outside. */
const BARS_KEPT = 256;
/** The most notes a turntable turned by hand sounds at a time, the nearest where the hand started. */
const SCROLLED_NOTES = 32;

/** A followed session's fragments for the worker's resolver (decision 141's fed texts): this app's own message, as `mine` is. */
export interface FedFragmentsMessage {
  readonly type: 'fed-fragments';
  readonly fragments: readonly (readonly [string, string])[];
}

/** A key held: the voice and the key it was pressed on, to let it go there. */
interface Held {
  readonly voice: string;
  readonly key: number;
}

/** A tap a view reads: the shell's source it opened (null while it is being opened, or none answered). */
interface Tap {
  source: string | null;
  read: number;
  /** What it was asked to read besides its levels, and whether it was asked at all. */
  wave: boolean;
  spectrum: boolean;
  asked?: boolean;
}

/** What `start` plays, and from where: the piece's second heard at the player's second (the run's beat, moved by edits). */
interface Anchor {
  player: number;
  piece: number;
  /** Where Play starts, in the piece's seconds: heard standing there until its first frame is. */
  from?: number;
}

export class ShellPlayer implements LiveSource {
  private live: LivePlayer | null = null;
  private waking: Promise<LivePlayer> | null = null;
  private out: GainNode | null = null;
  private plan: Plan | null = null;
  private code: string | null = null;
  /** The person's own fragments the piece may take (#626), sent to the worker before each load. */
  private mine: PieceSource['mine'] = undefined;
  /** The piece's trim (cells #1215), handed to each load of it. */
  private trim = 1;
  private worker: Worker | null = null;
  /** The text the shell has loaded (or been asked to), so a load that changes nothing isn't sent. */
  private sent: string | null = null;
  /** Where a run's piece time is pinned to the player's (null: not playing, or its start not answered yet). */
  private anchor: Anchor | null = null;
  /** Where the piece stands while not playing (its seconds): what Play goes on from. */
  private standsAt = 0;
  /** Whether the shell's piece stands where `standsAt` says (a seek or a scroll moves it without a load). */
  private placed = true;
  private stopFrames: () => void = () => {};
  /** The newest period heard, and the context's second it was first seen at, for the clock between periods. */
  private frame: ShellTapFrame | null = null;
  /** The player's second less the context's heard, as the latest periods say it (`heardNow`). */
  private offsets: number[] = [];
  /** The same, exactly, where the worklet last said where it stood (`stats().clock`): asked twice a second. */
  private exact: number | null = null;
  private exactAskedAt = -Infinity;
  private exactAsking = false;
  /** Periods heard: what the smoke test reads as windows played (`engineStats`). */
  private periods = 0;
  private readings = new Map<string, ShellTapReading>();
  /** A reading's scope spectrum, worked out once however many views draw it. */
  private scopes = new WeakMap<ShellTapReading, { left: Float32Array; right: Float32Array; sampleRate: number }>();
  private taps = new Map<string, Tap>();
  private notes = new Map<string, ShellHeardOnset[]>();
  private keys = new Map<number, Held>();
  private lastKey = 0;
  /** When each voice's latest key was pressed (the context's second), and each key's press to its first frame played (ms): decision 124's bound, measured. */
  private pressedAt = new Map<string, number>();
  readonly keyLags: number[] = [];
  private heard = true;

  /** Told when a piece that ends (`laps=`) has rung out and the transport paused itself there. */
  onEnded: ((end: number) => void) | null = null;
  /** Told when Stop cuts every key held. */
  onKeysCut: (() => void) | null = null;
  /** Where the notes played also go (MIDI out): fed from the plan here (`sendMidi`). */
  sink: NoteSink | null = null;
  /** MIDI out's windows, worked out here from the plan; where the run began and where they have been asked to. */
  private notesOut = new LocalEngine();
  private midiFrom = 0;
  private midiAsked: number | null = null;
  /** The bars a feed laid lately, each where it starts on the context's clock. */
  barsLaid: readonly BarLaid[] = [];
  /** The feed playing, and how to ask it now (`layAhead`); its timer. */
  private feeding: { run: number; lay: (lead?: number) => void; timer: ReturnType<typeof setInterval> } | null = null;
  private feeds = 0;
  /** When the hand last turned the turntable (performance.now() ms): the notes it passes spread over how long it took. */
  private scrolledAt = 0;
  tuning: Tuning = DEFAULT_TUNING;

  constructor(private readonly makeWorker: () => Worker) {}

  get state(): TransportState {
    return transportClock.state;
  }
  get playing(): boolean {
    return transportClock.state === 'playing';
  }
  private move(event: TransportEvent): void {
    transportClock.state = transition(transportClock.state, event);
  }

  /** Whether the built-in sound is heard (MIDI out alone, where it is off). */
  set internal(on: boolean) {
    this.heard = on;
    if (this.out) this.out.gain.value = on ? 1 : 0;
  }

  get sampleRate(): number | null {
    return this.live?.sampleRate ?? null;
  }

  /** The shell, awake: made on the first gesture that needs it, its context, its worker and its worklet. */
  private wake(): Promise<LivePlayer> {
    this.waking ??= (async () => {
      this.tuning = readTuning();
      const hint = this.tuning.latencyHint as AudioContextLatencyCategory | number;
      const context = new AudioContext({ latencyHint: hint });
      watchCapacity(context);
      const out = context.createGain();
      out.gain.value = this.heard ? 1 : 0;
      out.connect(context.destination);
      this.out = out;
      this.worker = this.makeWorker();
      const live = await createLivePlayer({ worker: this.worker, context, destination: out, ring: HANDS_RING, voices: true, probe: true, hz: TAP_HZ });
      this.live = live;
      // (the views' clock from now on, playing or not: what rings, the probe's notes, a key's)
      this.stopFrames = onFrames(this.tick, () => 40, 'clock');
      if (live.fallback) console.warn(`cells live player: on the page's thread, not a worklet: ${live.fallback}`);
      // (the mix's levels always: its periods are the clock the views are drawn on)
      await live.tap('mix');
      if (this.code !== null) await this.send(live, this.code, { paused: true, from: this.standsAt });
      return live;
    })();
    return this.waking.then(async (live) => {
      if (live.context.state !== 'running') await (live.context as AudioContext).resume().catch(() => undefined);
      return live;
    });
  }

  private async send(live: LivePlayer, code: string, how?: { paused?: boolean; from?: number }): Promise<number | null> {
    this.sent = code;
    if (this.mine?.length) this.worker?.postMessage({ type: 'mine', filed: this.mine } satisfies MineMessage);
    const loaded = await live.load(code, undefined, this.trim === 1 ? how : { ...how, trim: this.trim });
    if (!loaded.ok) console.warn('cells live player: the piece did not load', loaded.diagnostics);
    return loaded.ok ? loaded.at : null;
  }

  /** The piece from now on: playing, the shell swaps it in where the old one's beat is, and the run's time follows. */
  load(plan: Plan, source: PieceSource | null = null): void {
    const before = this.plan;
    this.plan = plan;
    this.notesOut.load(plan);
    this.code = source?.code ?? null;
    this.mine = source?.mine;
    const trim = source?.trim ?? 1;
    const live = this.live;
    // (a piece whose code is the same but whose trim is another, as an example opened over the same text, is loaded again)
    if (trim !== this.trim) this.sent = null;
    this.trim = trim;
    if (!live || this.code === null || this.code === this.sent) return;
    if (!this.playing) {
      void this.send(live, this.code, { paused: true, from: this.standsAt });
      this.placed = true;
      return;
    }
    void this.send(live, this.code).then((at) => {
      const run = this.anchor;
      if (at === null || !run || !before || !this.playing) return;
      const old = run.piece + (at - run.player);
      this.anchor = { player: at, piece: keepBeat(before, plan, old) };
    });
  }

  /** How many periods the live player has been heard playing (`cellStudio.engine()`: the smoke test's sign that a piece sounds). */
  engineStats(): { windows: number } {
    return { windows: this.periods };
  }

  /** A hand on anything, or a move in time: a stopped transport is paused from now on. */
  touch(): void {
    this.move('touch');
  }

  /**
   * Not playing, the timeline moved: Play goes on from there. Turned by hand, the notes it passes sound (at most
   * SCROLLED_NOTES, the nearest where the hand started), laid into the paused piece at once, spread over how long the hand
   * took (decision 141).
   */
  scroll(from: number, to: number, hand: boolean): void {
    if (this.playing) return;
    this.touch();
    if (from === to) return;
    this.standsAt = to;
    this.placed = false;
    if (!hand) return;
    const now = typeof performance === 'undefined' ? 0 : performance.now();
    const took = this.scrolledAt ? Math.min(100, Math.max(8, now - this.scrolledAt)) : 16;
    this.scrolledAt = now;
    const plan = this.plan;
    const live = this.live;
    if (!plan || !live) return;
    const [lo, hi] = from < to ? [from, to] : [to, from];
    const scale = Math.min(1.5, Math.max(0.02, took / 1000 / (hi - lo)));
    // (a drone's held note isn't a note a hand passes: it sounds while playing)
    const passed = eventsBetween(plan, lo, hi, true).filter((e) => !e.held);
    const forward = from < to;
    // (where the hand passes each: forward from the low end, backward from the high, on a window from 0)
    const events = (forward ? passed.slice(0, SCROLLED_NOTES) : passed.slice(-SCROLLED_NOTES))
      .map((e) => ({ ...e, at: forward ? e.at - lo : hi - e.at }))
      .sort((a, b) => a.at - b.at);
    if (events.length) void live.lay({ from: 0, to: hi - lo, events, tapes: [] }, undefined, scale);
  }

  /**
   * Where the player is heard now (its seconds), on the context's own clock: the player's second less the context's, as
   * the newest periods heard say it (each ends at or before the frame heard then, so the largest of the latest is the
   * nearest), carried continuously between them.
   */
  private heardNow(): number | null {
    const live = this.live;
    if (!live) return null;
    // (asked by every view each frame: worked out once a frame)
    const ms = typeof performance === 'undefined' ? 0 : performance.now();
    if (ms - this.heardCache.ms < HEARD_FOR && this.heardCache.live === live) return this.heardCache.value;
    const value = this.heardFresh(live);
    this.heardCache = { ms, live, value };
    return value;
  }

  private heardCache: { ms: number; live: LivePlayer | null; value: number | null } = { ms: -Infinity, live: null, value: null };

  private heardFresh(live: LivePlayer): number | null {
    const context = live.context as AudioContext;
    const heard = context.currentTime - (context.outputLatency || 0);
    const f = live.heard();
    if (f && f !== this.frame) {
      if (f.frame !== this.frame?.frame) {
        this.periods++;
        this.offsets.push(f.frame / live.sampleRate - heard);
        if (this.offsets.length > OFFSETS_KEPT) this.offsets.shift();
      }
      this.frame = f;
      for (const r of f.readings) this.readings.set(r.source, r);
    }
    const offset = this.offset();
    return offset === null ? null : heard + offset;
  }

  /** The player's second less the context's, where the worklet said it (else as the periods say it); null before either. */
  private offset(): number | null {
    const live = this.live;
    const now = typeof performance === 'undefined' ? 0 : performance.now();
    // (asked at once while there is none yet, as MIDI out waits for it: one question at a time)
    if (live && !this.exactAsking && (this.exact === null || now - this.exactAskedAt > 500)) {
      this.exactAskedAt = now;
      this.exactAsking = true;
      void live
        .stats()
        .then((st) => {
          if (st.clock && this.live === live) this.exact = (st.clock.frame - st.clock.context) / live.sampleRate;
        })
        .finally(() => (this.exactAsking = false));
    }
    return this.exact ?? (this.offsets.length ? Math.max(...this.offsets) : null);
  }

  private pieceAt(player: number): number {
    const run = this.anchor;
    return run ? Math.max(run.from ?? 0, run.piece + (player - run.player)) : this.standsAt;
  }

  /** The views' clock: where the piece is heard, the onsets the probe took, and taps no view reads any more closed. */
  private tick = (t: number): void => {
    const now = this.heardNow();
    const live = this.live;
    if (live) this.takeOnsets(live);
    if (this.playing && now !== null) {
      transportClock.seconds = this.pieceAt(now);
      this.sendMidi(now);
    }
    for (const [name, tap] of this.taps)
      if (t - tap.read > UNREAD_MS) {
        this.taps.delete(name);
        if (tap.source && tap.source !== 'mix') void live?.untap(tap.source);
      }
    const plan = this.plan;
    if (this.playing && !this.feeding && plan && Number.isFinite(plan.end) && transportClock.seconds > plan.end + TAIL) {
      const end = plan.end;
      this.pause();
      this.onEnded?.(end);
    }
  };

  /** The context MIDI out reads its clock from (midi.svelte.ts). */
  private context(): AudioContext | null {
    return (this.live?.context as AudioContext | undefined) ?? null;
  }

  /**
   * MIDI out: the plan's windows up to MIDI_LEAD past what is heard (`heard`, the player's second), each on the context's
   * clock where it is made. Only by the worklet's own clock (`exact`): the periods' estimate runs up to a period behind
   * until a second of them is in, and a note sent by it steps by up to 30 ms when the exact one comes (#776).
   */
  private sendMidi(heard: number): void {
    const sink = this.sink;
    const run = this.anchor;
    const T = this.context();
    const live = this.live;
    this.offset();
    const offset = this.exact;
    if (!sink || !run || !T || !live || this.midiAsked === null || offset === null) return;
    const until = this.pieceAt(heard + MIDI_LEAD);
    for (let from: number = this.midiAsked; from < until; from += MIDI_WINDOW) {
      const made = run.player + (from - run.piece) - offset;
      const { events, clock } = retime(this.notesOut.window(from, MIDI_WINDOW, this.midiFrom), made, 1);
      sink.play(T, events, made + MIDI_WINDOW, clock);
      this.midiAsked = from + MIDI_WINDOW;
    }
  }

  private takeOnsets(live: LivePlayer): void {
    for (const o of live.onsets()) {
      const pressed = o.pressed ? this.pressedAt.get(o.voice) : undefined;
      if (pressed !== undefined) (this.pressedAt.delete(o.voice), this.keyLags.push((o.time - pressed) * 1000));
      if (this.keyLags.length > 64) this.keyLags.shift();
      noteStats.played++;
      const kept = this.notes.get(o.voice) ?? [];
      kept.push(o);
      if (kept.length > NOTES_KEPT) kept.shift();
      this.notes.set(o.voice, kept);
    }
  }

  /** Play, from the cursor: on from where it was paused, or from `from` where the piece was moved. */
  async start(from = 0): Promise<void> {
    if (this.playing) return;
    const live = await this.wake();
    const at = Math.max(0, from);
    let player: number | null;
    if (this.placed && Math.abs(at - this.standsAt) < 1e-6 && this.code === this.sent) player = await this.play(live);
    else if (this.code === null || (await this.send(live, this.code, { paused: true, from: at })) === null) player = null;
    // (a load while paused stands where it takes over, decision 138: a seek is a load standing there, then Play)
    else player = await this.play(live);
    if (player === null) return;
    this.anchor = { player, piece: at, from: at };
    this.midiFrom = at;
    this.midiAsked = Math.round(at * 4) / 4;
    this.placed = true;
    this.move('play');
    // (at once, not on the next tick, which comes up to 40 ms later: #780)
    if (this.sink?.plugged) {
      const now = this.heardNow();
      if (now !== null) this.sendMidi(now);
    }
  }

  /** The shell playing from now, or, while MIDI out has an output, MIDI_START past what it has rendered; the player's second it plays from. */
  private async play(live: LivePlayer): Promise<number> {
    let at: number | undefined;
    if (this.sink?.plugged) {
      const asked = performance.now();
      let st = await live.stats();
      while (!st.clock && performance.now() - asked < CLOCK_WAIT) {
        await new Promise((done) => setTimeout(done, 5));
        st = await live.stats();
      }
      if (st.clock) this.exact = (st.clock.frame - st.clock.context) / live.sampleRate;
      at = st.rendered / live.sampleRate + MIDI_START;
    }
    return (await live.play(at)).frame / live.sampleRate;
  }

  /** Pause: the piece's clock stands still where it is heard; what rings rings on, and hands still work. */
  pause(): void {
    if (!this.playing) return;
    if (this.feeding) return this.endFeed();
    const now = this.heardNow();
    this.standsAt = now === null ? this.standsAt : this.pieceAt(now);
    this.anchor = null;
    this.midiAsked = null;
    const T = this.context();
    if (T) this.sink?.stop(T);
    transportClock.seconds = 0;
    this.move('pause');
    void this.live?.pause();
  }

  /** Stop: the piece back at its start, standing; every key let go. */
  stop(): void {
    this.pause();
    for (const id of [...this.keys.keys()]) this.release(id);
    this.onKeysCut?.();
    this.resetState();
    this.move('stop');
  }

  /** Back to the start as written: the piece loaded again, standing at 0. */
  resetState(): void {
    this.standsAt = 0;
    this.placed = true;
    this.notesOut.reset();
    const live = this.live;
    if (live && this.code !== null) void this.send(live, this.code, { paused: true, from: 0 });
  }

  /** A shell made again on another tuning (its context's latency is fixed when it is made): the latency test's. */
  async retune(to: Tuning | null): Promise<void> {
    this.stop();
    this.tuning = to ?? readTuning();
    this.stopFrames();
    const live = this.live;
    this.live = null;
    this.waking = null;
    this.sent = null;
    this.frame = null;
    this.offsets = [];
    this.exact = null;
    this.taps.clear();
    this.readings.clear();
    if (live) await live.close();
    await this.wake();
  }

  /**
   * Play what a feed lays (a session's song, #478 rung 3) in place of the piece (decision 141): each text it plays loaded
   * fed where its first window is heard, each window laid where its time on the page's clock is heard, every FEED_EVERY;
   * MIDI out sends it too. Pause or Stop ends it, and the piece stands where it stood.
   */
  async feed(feed: Feed): Promise<void> {
    if (this.playing) return;
    const live = await this.wake();
    // (the piece is loaded again when Play comes back to it)
    this.sent = null;
    this.placed = false;
    const run = ++this.feeds;
    let loaded: string | null = null;
    const lay = (lead = FEED_LEAD) => {
      if (this.feeding?.run !== run || this.live !== live) return;
      const now = performance.now() / 1000;
      const heard = this.heardAtPage(live, now);
      const offset = this.offset();
      if (heard === null || offset === null) return;
      const T = this.context();
      for (const f of feed.next(now, now + FEED_LEAD, now + lead)) {
        // (the player's second heard at the window's start on the page's clock)
        const at = heard + (f.time - now);
        if (f.code !== loaded) {
          loaded = f.code;
          this.worker?.postMessage({ type: 'fed-fragments', fragments: (f.fragments ?? []).map((x) => [x.id, x.text] as const) } satisfies FedFragmentsMessage);
          void live.load(f.code, at, { fed: true }).then((l) => {
            if (!l.ok) console.warn('cells live player: a text the session plays did not load', l.diagnostics);
          });
        }
        const made = at - offset;
        if (f.starts) this.barsLaid = [...this.barsLaid, { ...f.starts, at: made }].slice(-BARS_KEPT);
        void live.lay(f.window, at, f.scale);
        if (this.sink && T) {
          const { events, clock } = retime(f.window, made, f.scale);
          this.sink.play(T, events, made + (f.window.to - f.window.from) * f.scale, clock);
        }
      }
    };
    this.feeding = { run, lay, timer: setInterval(() => lay(), FEED_EVERY * 1000) };
    this.move('play');
    lay();
  }

  /** Lay what the feed has to play at once, up to SWITCH_LEAD ahead where it is known: before work that holds the page (#513). */
  layAhead(): void {
    this.feeding?.lay(SWITCH_LEAD);
  }

  /** The feed's end: its timer stopped, MIDI out let go, the fed text hushed, the piece loaded again standing where it stood. */
  private endFeed(): void {
    const f = this.feeding;
    if (!f) return;
    clearInterval(f.timer);
    this.feeding = null;
    const T = this.context();
    if (T) this.sink?.stop(T);
    this.worker?.postMessage({ type: 'fed-fragments', fragments: [] } satisfies FedFragmentsMessage);
    transportClock.seconds = 0;
    this.move('pause');
    const live = this.live;
    if (live && this.code !== null) void this.send(live, this.code, { paused: true, from: this.standsAt }).then(() => (this.placed = true));
  }

  /** The player's second heard at a moment on the page's clock (seconds): the context's output timestamp where it has one. */
  private heardAtPage(live: LivePlayer, page: number): number | null {
    const offset = this.offset();
    if (offset === null) return null;
    const c = live.context as AudioContext;
    const ts = typeof c.getOutputTimestamp === 'function' ? c.getOutputTimestamp() : null;
    if (ts && ts.contextTime !== undefined && ts.performanceTime !== undefined && ts.performanceTime > 0) return ts.contextTime + (page - ts.performanceTime / 1000) + offset;
    const heard = this.heardNow();
    return heard === null ? null : heard + (page - performance.now() / 1000);
  }

  /** Where the piece is heard at a moment on the page's clock (ms), while playing. */
  heardAt(ms: number): number | null {
    const now = this.heardNow();
    if (!this.playing || now === null) return null;
    return this.pieceAt(now - (performance.now() - ms) / 1000);
  }

  audioInfo(): AudioInfo {
    const c = this.live?.context as AudioContext | undefined;
    const t = this.tuning;
    const tuning = `${typeof t.latencyHint === 'number' ? `${t.latencyHint} s` : t.latencyHint}, cells' live player (ring ${this.live ? Math.round(this.live.latency * 1000) : '–'} ms${this.live?.fallback ? `, on the page's thread: ${this.live.fallback}` : ''})`;
    const notes = { ...noteStats };
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
    return {
      state: c?.state ?? null,
      sampleRate: num(c?.sampleRate),
      baseLatency: num(c?.baseLatency),
      outputLatency: num(c?.outputLatency),
      currentTime: num(c?.currentTime),
      playout: playoutOf(c),
      notes,
      heardLatency: heardLatency(c ?? null),
      tuning,
      pictureLag: this.live ? this.live.latency : null,
    };
  }

  // the hands (decision 138): each lays hold through the shell, playing or not

  /**
   * What is being rendered now, the player's second, and the piece's there while it plays (null standing): what a hand
   * laid now falls on, and `at` of a press or a release counts from. Null until the shell is awake and has said where it is.
   */
  rendering(): { readonly at: number; readonly piece: number | null } | null {
    const offset = this.offset();
    if (!this.live || offset === null) return null;
    const at = this.live.context.currentTime + offset + this.live.latency;
    return { at, piece: this.anchor && this.playing ? this.pieceAt(at) : null };
  }

  /** Wake the shell with no sound: what plays through `rendering` waits for it. */
  ready(): void {
    void this.wake();
  }

  press(voice: string, freq: number, velocity: number, at?: number): number {
    this.touch();
    const id = ++this.lastKey;
    const key = 12 * Math.log2(freq / C4);
    this.keys.set(id, { voice, key });
    if (this.live) this.pressedAt.set(voice, this.live.context.currentTime);
    void this.wake().then((live) => live.press(voice, key, Math.min(1, Math.max(0, velocity / 127)), at));
    return id;
  }
  release(id: number, at?: number): void {
    const k = this.keys.get(id);
    if (!k) return;
    this.keys.delete(id);
    void this.wake().then((live) => live.release(k.voice, k.key, at));
  }
  strike(name: string, x: number, index?: number): void {
    this.touch();
    void this.wake().then((live) => live.strike(name, Math.min(1, Math.max(0, x)), index));
  }
  damp(name: string, on: boolean): void {
    if (on) this.touch();
    void this.wake().then((live) => live.damp(name, on));
  }
  bow(name: string, amount: number | null): void {
    if (amount !== null) this.touch();
    void this.wake().then((live) => live.bow(name, amount));
  }
  grab(cell: string, speed: number | null): void {
    if (speed !== null) this.touch();
    void this.live?.grab(cell, speed);
  }
  scrub(tape: string, u: number | null): void {
    if (u !== null) this.touch();
    void this.live?.scrub(tape, u);
  }

  // the views: what each reads, off the taps

  /** The shell's source for a cell the views name: the sound card's mix, a mix cell's sum, or a voice (a head, a resonator). */
  private sourceOf(name: string): string[] {
    const c = this.plan?.result.cells.get(name);
    if (c?.sink) return ['mix'];
    if (c?.mix) return [`mix:${name}`];
    return [`voice:${name}`, `mix:${name}`];
  }

  /**
   * The reading of what a view names, its tap opened on the first ask (null until it reads), and asked again for more
   * where a view needs what it doesn't read yet: a waveform, a spectrum, or its levels alone (a tape's meter). Each is
   * sent to the page 30 times a second, so a tap reads only what its views draw.
   */
  private reading(name: string, need: 'wave' | 'spectrum' | 'level'): ShellTapReading | null {
    const live = this.live;
    if (!live) return null;
    const now = typeof performance === 'undefined' ? 0 : performance.now();
    let tap = this.taps.get(name);
    if (!tap) this.taps.set(name, (tap = { source: null, read: now, wave: false, spectrum: false }));
    tap.read = now;
    if ((need === 'wave' && !tap.wave) || (need === 'spectrum' && !tap.spectrum) || (need === 'level' && !tap.asked)) {
      tap.asked = true;
      if (need === 'wave') tap.wave = true;
      if (need === 'spectrum') tap.spectrum = true;
      const asked = tap;
      const ask = { ...(tap.wave ? { wave: WAVE } : {}), ...(tap.spectrum ? { spectrum: SPECTRUM, smoothing: SMOOTHING } : {}) };
      void (async () => {
        for (const source of asked.source ? [asked.source] : this.sourceOf(name)) if ((await live.tap(source, ask)).ok) return void (asked.source = source);
      })();
    }
    this.heardNow();
    return tap.source ? (this.readings.get(tap.source) ?? null) : null;
  }

  waveform(name: string): Float32Array | null {
    return this.reading(name, 'wave')?.wave ?? null;
  }
  freqs(name: string): { db: Float32Array; hz: number } | null {
    const r = this.reading(name, 'spectrum');
    return r?.spectrum && this.live ? { db: r.spectrum, hz: this.live.sampleRate / SPECTRUM } : null;
  }
  spectrum(voice: string): { left: Float32Array; right: Float32Array; sampleRate: number } | null {
    if (this.state === 'stopped') return null;
    const r = this.reading(voice, 'spectrum');
    if (!r?.spectrum || !this.live) return null;
    const cached = this.scopes.get(r);
    if (cached) return cached;
    const scope = new Float32Array(SCOPE_BINS);
    const per = r.spectrum.length / SCOPE_BINS;
    for (let i = 0; i < SCOPE_BINS; i++) {
      let top = -Infinity;
      for (let k = i * per; k < (i + 1) * per; k++) top = Math.max(top, r.spectrum[k]!);
      scope[i] = top;
    }
    const read = { left: scope, right: scope, sampleRate: this.live.sampleRate };
    this.scopes.set(r, read);
    return read;
  }
  resonance(name: string): { modes: number[]; exciters: number[] } | null {
    const c = this.plan?.result.cells.get(name);
    if (!c || typeof c.params.body !== 'string' || !this.live) return null;
    const r = this.reading(name, 'spectrum');
    return r?.spectrum ? resonanceIn(r.spectrum, this.live.sampleRate / SPECTRUM, bodyTunings(c, c.params.body)) : null;
  }
  note(voice: string): number | null {
    if (this.state === 'stopped' || !this.live) return null;
    const heard = this.live.context.currentTime - (this.live.context as AudioContext).outputLatency;
    const kept = this.notes.get(voice) ?? [];
    for (let i = kept.length - 1; i >= 0; i--) if (kept[i]!.time <= heard) return kept[i]!.freq;
    return null;
  }
  tapePos(tape: string): number | null {
    const plan = this.plan;
    if (!plan) return null;
    const motion = tapeMotion(plan.result, clocking(plan.result, plan.statics), tape);
    return motion.pos(this.playing ? transportClock.seconds : this.standsAt);
  }
  /** How loud what a tape records is now (0 … 1): the voice its `write=` takes. */
  tapeLevel(tape: string): number | null {
    if (!this.plan || this.state === 'stopped') return null;
    const src = this.plan.result.cells.get(tape)?.params.write;
    const o = typeof src === 'string' ? this.plan.result.outputs.find((x) => x.cell === src) : undefined;
    const r = o ? this.reading(o.voice, 'level') : null;
    if (!r) return 0;
    const peak = Math.max(r.peak[0], r.peak[1]);
    const db = peak > 0 ? 20 * Math.log10(peak) : -Infinity;
    return Math.min(1, Math.max(0, (db + 90) / 60));
  }

  dispose(): void {
    this.stopFrames();
    const live = this.live;
    this.live = null;
    this.waking = null;
    void live?.close();
  }
}

/** The browser's playout statistics for a context, where it keeps them (Chromium's `playoutStats`). */
function playoutOf(c: AudioContext | undefined): AudioInfo['playout'] {
  const st = (c as unknown as { playoutStats?: Record<string, number> } | undefined)?.playoutStats;
  if (!st) return null;
  return {
    underrunEvents: st.underrunEvents ?? 0,
    underrunDuration: st.underrunDuration ?? 0,
    totalDuration: st.totalDuration ?? 0,
    averageLatency: st.averageLatency ?? 0,
    maximumLatency: st.maximumLatency ?? 0,
  };
}

/** cells' live player, its worker this app's (shell.worker.ts). */
export const shellPlayer = () => new ShellPlayer(() => new Worker(new URL('./shell.worker.ts', import.meta.url), { type: 'module' }));
