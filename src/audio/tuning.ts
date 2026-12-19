/**
 * How the audio context is tuned: the latency hint (how big a buffer the browser asks the device for: bigger is safer
 * against underruns and costs latency), which the live player's context is made on. The default is the safe one; for
 * finding out how far it can go on a real device it can be set from the address (`?latency=interactive`,
 * `?latency=0.05`) and is kept until `?latency=off` (see docs/ui/performance.md).
 */

export type LatencyHint = 'interactive' | 'balanced' | 'playback' | number;

export interface Tuning {
  latencyHint: LatencyHint;
}

/**
 * `balanced` (about 55 ms from made to heard on a phone that gave 280 ms with `playback`): measured on an Android phone
 * with the full latency test (docs/ui/performance.md) with no late or left-out notes on the heaviest pieces. `interactive`
 * (25 ms) held too, with a smaller margin; `playback` is the old default, for a device that struggles.
 */
export const DEFAULT_TUNING: Tuning = { latencyHint: 'balanced' };

const HINTS = ['interactive', 'balanced', 'playback'] as const;

export function parseLatency(v: string | null | undefined): LatencyHint | null {
  if (!v) return null;
  if ((HINTS as readonly string[]).includes(v)) return v as LatencyHint;
  const n = Number(v);
  return Number.isFinite(n) && n > 0 && n <= 1 ? n : null;
}

/**
 * The tuning from the address and what was kept: an address value wins and is kept; `off` forgets it. Returns the
 * tuning, and what to keep (null: forget).
 */
export function resolveTuning(search: string, kept: { latency: string | null }): { tuning: Tuning; keep: { latency: string | null } } {
  const given = new URLSearchParams(search).get('latency');
  const latency =
    given === 'off' ? null : given !== null && parseLatency(given) !== null ? given : kept.latency !== null && parseLatency(kept.latency) !== null ? kept.latency : null;
  return { tuning: { latencyHint: parseLatency(latency) ?? DEFAULT_TUNING.latencyHint }, keep: { latency } };
}
