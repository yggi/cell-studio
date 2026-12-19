/**
 * The audio device: the tuning the live player's context is made on (`balanced`, or as the address asks), and what the
 * context reports for the performance report and MIDI out (its latencies, its clock, the render thread's load and
 * underruns where the browser has them). Nothing here starts audio by itself.
 */
import { capacity } from './stats';
import { resolveTuning, type Tuning, DEFAULT_TUNING } from './tuning';
import { storageKey } from '../storageKey';
import { clockOffset, type ClockOffset, type OutputClock } from '@yggi/webmidi/core';

/** The render thread's load and underruns, once a second, where the browser reports them (stats.ts `capacity`). */
export function watchCapacity(context: BaseAudioContext): void {
  const probe = capacity.probe;
  try {
    probe.inPrototype = typeof AudioContext === 'undefined' ? null : 'renderCapacity' in AudioContext.prototype;
    const rc = (context as unknown as Record<string, unknown>).renderCapacity as
      | { start(o: { updateInterval: number }): void; addEventListener(t: 'update', f: (e: { averageLoad: number; peakLoad: number; underrunRatio: number }) => void): void }
      | undefined;
    probe.onContext = !!rc;
    if (!rc) return;
    capacity.supported = true;
    rc.addEventListener('update', (e) => {
      probe.updates++;
      capacity.events.push({ t: performance.now(), avg: e.averageLoad, peak: e.peakLoad, underrun: e.underrunRatio });
      if (capacity.events.length > 3600) capacity.events.splice(0, capacity.events.length - 3600);
    });
    rc.start({ updateInterval: 1 });
    probe.started = true;
  } catch (e) {
    probe.error = e instanceof Error ? e.message : String(e); // (shown in the report: "not available here" is what #91 could not tell apart)
  }
}

// one clock pairing per context: a retuned context starts its own
const clocks = new WeakMap<object, ClockOffset>();

/**
 * The audio clock against the page's at the moment heard, for this context (`clockOffset`, `@yggi/webmidi/core`): what MIDI timestamps are
 * read against, and what `heardLatency` reads, so the pictures and MIDI out follow one estimate.
 */
export function contextClock(context: BaseAudioContext | null): ClockOffset | null {
  const n = context as (OutputClock & { getOutputTimestamp?: () => { contextTime?: number; performanceTime?: number }; outputLatency?: number }) | null;
  if (!n || typeof n.currentTime !== 'number') return null;
  let clock = clocks.get(n);
  if (!clock) {
    const native = n;
    clock = clockOffset({
      get currentTime() {
        return native.currentTime;
      },
      get latency() {
        return outputLatency(native) ?? 0;
      },
      ...(typeof native.getOutputTimestamp === 'function' && { outputTimestamp: () => native.getOutputTimestamp!() }),
    });
    clocks.set(n, clock);
  }
  return clock;
}

/** Seconds between a sample being made and being heard now, from the output timestamp's pairing (null where there is none). */
export function heardLatency(context: BaseAudioContext | null): number | null {
  try {
    const clock = contextClock(context);
    if (!context || !clock?.paired) return null;
    clock.update();
    return Math.max(0, context.currentTime - clock.heard());
  } catch {
    return null;
  }
}

/** The browser's own output latency, for a browser without an output timestamp (null where it says nothing). */
function outputLatency(context: object | null): number | null {
  const own = (context as { outputLatency?: unknown } | null)?.outputLatency;
  return typeof own === 'number' && Number.isFinite(own) ? own : null;
}

export interface AudioInfo {
  state: string | null;
  sampleRate: number | null;
  baseLatency: number | null;
  outputLatency: number | null;
  currentTime: number | null;
  playout: { underrunEvents: number; underrunDuration: number; totalDuration: number; averageLatency: number; maximumLatency: number } | null;
  /** Notes scheduled / shifted late / left out for being > 50 ms late, since the page loaded. */
  notes: { played: number; late: number; dropped: number; worstLateMs: number };
  /** Seconds between a sample being made and being heard, from the output timestamp (null where there is none). */
  heardLatency: number | null;
  /** The tuning in force (the latency hint and the look-ahead), as words. */
  tuning: string;
  /** Seconds the pictures are held back from the audio clock now (null: not playing yet); the player fills it in. */
  pictureLag: number | null;
}

const KEPT = { latency: storageKey('cell-studio-latency'), lookahead: storageKey('cell-studio-lookahead') };
/** The tuning the address and the kept settings ask for (and keeps the address's). */
export function readTuning(): Tuning {
  if (typeof location === 'undefined') return DEFAULT_TUNING;
  let kept = { latency: null as string | null, lookahead: null as string | null };
  try {
    kept = { latency: localStorage.getItem(KEPT.latency), lookahead: localStorage.getItem(KEPT.lookahead) };
  } catch {
    /* no storage here */
  }
  const { tuning, keep } = resolveTuning(location.search, kept);
  try {
    for (const k of ['latency', 'lookahead'] as const) keep[k] === null ? localStorage.removeItem(KEPT[k]) : localStorage.setItem(KEPT[k], keep[k]!);
  } catch {
    /* no storage here */
  }
  return tuning;
}
