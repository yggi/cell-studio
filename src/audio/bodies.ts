/**
 * Where a resonator's bodies ring (body=, cells' `BODIES`), worked out from its cell alone: the frequencies the live
 * views read a resonator's spectrum at (the shell's taps, decision 133) to light its modes and exciters.
 */
import { BODIES } from '@yggi/cells/inspect';
import type { ResolvedCell } from '@yggi/cells';

/** A body's ringing frequencies: each exciter's own (`f`) and its modes' (none for a spring). */
export interface BodyTuning {
  readonly f: number;
  readonly modes: readonly number[];
}

/** Where a resonator's bodies ring (Hz), worked out from its cell alone: what a spectrum of it is read at (`resonanceIn`). */
export function bodyTunings(c: ResolvedCell, type: string): BodyTuning[] {
  const f0 = c.freq > 0 ? c.freq : 440;
  return (c.exciters ?? [{ shift: 0, params: {} }]).map((x) => {
    const t = typeof x.params.body === 'string' && BODIES[x.params.body] ? x.params.body : type;
    const f = f0 * Math.pow(2, x.shift / 12);
    const modes = t === 'spring' ? [] : (BODIES[t] ?? []).map(([r]) => f * r).filter((fm) => fm <= 18000);
    return { f, modes };
  });
}

/** How strongly each mode and exciter rings (0 … 1), read off a spectrum (dB a bin, `hz` a bin) at their frequencies. */
export function resonanceIn(db: Float32Array, hz: number, bodies: readonly BodyTuning[]): { modes: number[]; exciters: number[] } {
  const at = (f: number) => {
    const i = Math.round(f / hz);
    let top = -Infinity;
    for (let k = Math.max(0, i - 2); k <= Math.min(db.length - 1, i + 2); k++) top = Math.max(top, db[k]!);
    return Math.min(1, Math.max(0, (top + 90) / 60));
  };
  const n = Math.max(0, ...bodies.map((p) => p.modes.length));
  const modes = Array.from({ length: n }, (_, k) => Math.max(0, ...bodies.map((p) => (p.modes[k] === undefined ? 0 : at(p.modes[k])))));
  return { modes, exciters: bodies.map((p) => at(p.f)) };
}
