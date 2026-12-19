/**
 * Playing through cells' live player (yggi/cells decision 124's host shell, #755): the piece's text compiled and
 * rendered in a worker, its blocks played by a worklet, in place of this app's own Tone.js chain (player.ts). The same
 * surface as `Player`, so the app picks one at page load (`choosePlayer`, `?player=cells`) and nothing else changes:
 * the transport's three states, edits that keep the beat, keys, held free()s (they are in the text it loads), the five
 * hands (decision 138), and the live views, which read the shell's taps (decision 133) where the own chain's read its
 * `AnalyserNode`s.
 *
 * MIDI out (`sink`) is fed from the piece's plan here on the page, its windows on the context's clock where the shell's
 * are heard. Not here yet, each played by the own chain only: a followed session (`feed`), and a turntable turned while
 * stopped sounding the notes it passes (`scroll`).
 */
import { HANDS_RING, createLivePlayer, type LivePlayer, type ShellHeardOnset, type ShellTapFrame, type ShellTapReading } from '@yggi/cells/web';
import { keepBeat, retime, type Plan } from '@yggi/cells';
import { clocking, tapeMotion } from '@yggi/cells/inspect';
import { transportClock } from './clock.svelte';
import { transition, type TransportEvent, type TransportState } from './transport';
import { onFrames } from '@yggi/cell-ui/web';
import { readTuning, type AudioInfo } from './device';
import { DEFAULT_TUNING, type Tuning } from './tuning';
import { noteStats } from './stats';
import { storageKey } from '../storageKey';
import { bodyTunings, resonanceIn } from './voice/resonator';
import { LocalEngine, type EngineStats, type MineMessage, type PieceSource } from './engine';
import type { BarLaid, Feed, NoteSink } from './player';
import type { LiveSource } from './live';

/** After a piece's end, how long its last notes ring before the transport stops (as player.ts). */
const TAIL = 2.5;
/** What a view's tap reads besides its levels: a scope's waveform, and a spectrum fine enough for the waterfall. */
const WAVE = 2048;
const SPECTRUM = 8192;
const SMOOTHING = 0.5;
/** The scope's spectrum (`spectrum`), in bins: the own chain's analyser's 1024, each the loudest of the tap's it spans. */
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
/** MIDI out's windows (code seconds), and how far ahead of what is heard they are sent (seconds), as player.ts lays its own. */
const MIDI_WINDOW = 0.25;
const MIDI_LEAD = 0.3;
/** C4, the key `press` counts its semitones from. */
const C4 = 261.6256;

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
}

export class ShellPlayer implements LiveSource {
  private live: LivePlayer | null = null;
  private waking: Promise<LivePlayer> | null = null;
  private out: GainNode | null = null;
  private plan: Plan | null = null;
  private code: string | null = null;
  /** The person's own fragments the piece may take (#626), sent to the worker before each load. */
  private mine: PieceSource['mine'] = undefined;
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
  /** The bars a feed laid: none, as no feed plays here. */
  readonly barsLaid: readonly BarLaid[] = [];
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
    const loaded = await live.load(code, undefined, how);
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
    const live = this.live;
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

  engineStats(): EngineStats {
    return { kind: 'worker', windows: this.periods, computeMs: 0, computeMax: 0, roundTripMs: 0, roundTripMax: 0, late: 0, loadMs: 0 };
  }

  /** A hand on anything, or a move in time: a stopped transport is paused from now on. */
  touch(): void {
    this.move('touch');
  }

  /** Not playing, the timeline moved: Play goes on from there (a turntable turned by hand sounds no notes here yet). */
  scroll(from: number, to: number, _hand: boolean): void {
    if (this.playing) return;
    this.touch();
    if (from !== to) ((this.standsAt = to), (this.placed = false));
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
    if (live && now - this.exactAskedAt > 500) {
      this.exactAskedAt = now;
      void live.stats().then((st) => {
        if (st.clock && this.live === live) this.exact = (st.clock.frame - st.clock.context) / live.sampleRate;
      });
    }
    return this.exact ?? (this.offsets.length ? Math.max(...this.offsets) : null);
  }

  private pieceAt(player: number): number {
    const run = this.anchor;
    return run ? Math.max(0, run.piece + (player - run.player)) : this.standsAt;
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
    if (this.playing && plan && Number.isFinite(plan.end) && transportClock.seconds > plan.end + TAIL) {
      const end = plan.end;
      this.pause();
      this.onEnded?.(end);
    }
  };

  /** The context as MIDI out reads its clock (midi.svelte.ts reads `getContext().rawContext` and `immediate()`, as Tone's). */
  private toneLike(): Parameters<NoteSink['play']>[0] | null {
    const c = this.live?.context;
    return c ? ({ getContext: () => ({ rawContext: c }), immediate: () => c.currentTime } as unknown as Parameters<NoteSink['play']>[0]) : null;
  }

  /** MIDI out: the plan's windows up to MIDI_LEAD past what is heard (`heard`, the player's second), each on the context's clock where it is made. */
  private sendMidi(heard: number): void {
    const sink = this.sink;
    const run = this.anchor;
    const T = this.toneLike();
    const live = this.live;
    const offset = this.offset();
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
    if (this.placed && Math.abs(at - this.standsAt) < 1e-6 && this.code === this.sent) player = (await live.play()).frame / live.sampleRate;
    else if (this.code === null || (await this.send(live, this.code, { paused: true, from: at })) === null) player = null;
    // (a load while paused stands where it takes over, decision 138: a seek is a load standing there, then Play)
    else player = (await live.play()).frame / live.sampleRate;
    if (player === null) return;
    this.anchor = { player, piece: at };
    this.midiFrom = at;
    this.midiAsked = Math.round(at * 4) / 4;
    this.placed = true;
    this.move('play');
  }

  /** Pause: the piece's clock stands still where it is heard; what rings rings on, and hands still work. */
  pause(): void {
    if (!this.playing) return;
    const now = this.heardNow();
    this.standsAt = now === null ? this.standsAt : this.pieceAt(now);
    this.anchor = null;
    this.midiAsked = null;
    const T = this.toneLike();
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

  /** Not played here: a followed session plays through the own chain (`?player=chain`). */
  async feed(_feed: Feed): Promise<void> {
    console.warn('cells live player: a followed session plays through the own chain for now (#755)');
  }
  layAhead(): void {}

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
    noteStats.worstLateMs = 0;
    const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
    return {
      state: c?.state ?? null,
      sampleRate: num(c?.sampleRate),
      baseLatency: num(c?.baseLatency),
      outputLatency: num(c?.outputLatency),
      currentTime: num(c?.currentTime),
      playout: null,
      notes,
      heardLatency: null,
      tuning,
      pictureLag: this.live ? this.live.latency : null,
    };
  }

  // the hands (decision 138): each lays hold through the shell, playing or not

  press(voice: string, freq: number, velocity: number): number {
    this.touch();
    const id = ++this.lastKey;
    const key = 12 * Math.log2(freq / C4);
    this.keys.set(id, { voice, key });
    if (this.live) this.pressedAt.set(voice, this.live.context.currentTime);
    void this.wake().then((live) => live.press(voice, key, Math.min(1, Math.max(0, velocity / 127))));
    return id;
  }
  release(id: number): void {
    const k = this.keys.get(id);
    if (!k) return;
    this.keys.delete(id);
    void this.wake().then((live) => live.release(k.voice, k.key));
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
  /** How loud what a tape records is now (0 … 1): the voice its `write=` takes, as the own chain reads a note tape's. */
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

/** Which player plays (#755): cells' live player where the address says `?player=cells` (kept from then on), the own chain where `?player=chain`, or as kept. */
export function wantsShell(): boolean {
  let want: string | null = null;
  try {
    const asked = new URLSearchParams(location.search).get('player');
    if (asked === 'cells' || asked === 'chain') localStorage.setItem(storageKey('cell-studio:player'), asked);
    want = asked ?? localStorage.getItem(storageKey('cell-studio:player'));
  } catch {
    // (no address or storage here: the own chain)
  }
  return want === 'cells' && typeof Worker !== 'undefined' && typeof AudioWorkletNode !== 'undefined';
}

/** cells' live player, its worker this app's (shell.worker.ts). */
export const shellPlayer = () => new ShellPlayer(() => new Worker(new URL('./shell.worker.ts', import.meta.url), { type: 'module' }));
