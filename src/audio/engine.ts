/**
 * The windows of a piece worked out on the page, on the plan the app already has (#15): what MIDI out sends (shell.ts
 * `notesOut`), and what a piece's text and its fragments are, for a worker that compiles it again (the live player's,
 * the export's).
 */
import { emptyWindow, type Env, type Locked, type Plan, resetPhysics, type Window, windowAt } from '@yggi/cells';

/** The person's filed fragments, by id and text, sent to a worker before a load. */
export interface MineMessage {
  readonly type: 'mine';
  readonly filed: readonly (readonly [string, string])[];
}

/** The text a plan was compiled from, its environment and its lockfile's hashes: what an engine elsewhere needs to make the same plan. */
export interface PieceSource {
  readonly code: string;
  readonly env?: Env;
  readonly locked?: readonly Locked[];
  /** The person's own fragments it may take (#626), by id and text: an engine elsewhere resolves through them. */
  readonly mine?: readonly (readonly [string, string])[];
}

/** How the windows went: for measuring (`cellStudio.engine()`), not for playing. */
export interface EngineStats {
  readonly kind: 'local' | 'worker';
  /** Windows asked for (the live player's: its periods heard). */
  windows: number;
  /** Time to work them out (ms), summed and at worst. */
  computeMs: number;
  computeMax: number;
  /** From asking to the answer (ms), summed and at worst; answers too late (0 where nothing is asked elsewhere). */
  roundTripMs: number;
  roundTripMax: number;
  late: number;
  /** Compile + plan time of the last load elsewhere (ms). */
  loadMs: number;
}

const zero = (kind: EngineStats['kind']): EngineStats => ({ kind, windows: 0, computeMs: 0, computeMax: 0, roundTripMs: 0, roundTripMax: 0, late: 0, loadMs: 0 });
const now = () => (typeof performance !== 'undefined' ? performance.now() : Date.now());

export class LocalEngine {
  readonly kind = 'local';
  private plan: Plan | null = null;
  private s = zero('local');

  load(plan: Plan): void {
    this.plan = plan;
  }
  window(from: number, length: number, begins = 0): Window {
    const t0 = now();
    const w = this.plan ? windowAt(this.plan, from, length, { begins }) : emptyWindow(from, length);
    const ms = now() - t0;
    this.s.windows++;
    this.s.computeMs += ms;
    this.s.computeMax = Math.max(this.s.computeMax, ms);
    return w;
  }
  reset(): void {
    if (this.plan) resetPhysics(this.plan.result);
  }
  stats(): EngineStats {
    return { ...this.s };
  }
  dispose(): void {}
}
