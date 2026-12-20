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
  /** Its file's `trim:` (`pieceMeta(file).trim`, cells #1215): the loudness check's gain, linear; 1 where left out. */
  readonly trim?: number;
}

/** The plan's windows worked out here (MIDI out's), one at a time. */
export class LocalEngine {
  private plan: Plan | null = null;

  load(plan: Plan): void {
    this.plan = plan;
  }
  window(from: number, length: number, begins = 0): Window {
    return this.plan ? windowAt(this.plan, from, length, { begins }) : emptyWindow(from, length);
  }
  reset(): void {
    if (this.plan) resetPhysics(this.plan.result);
  }
}
