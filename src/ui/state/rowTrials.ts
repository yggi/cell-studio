/**
 * Where a fresh graph's rows' order is chosen when the page may not stand still for it (#672): a worker that runs
 * `bestRowOrder` (`ui/rows.worker.ts`), one job at a time, a job for a shape already asked for the same one. `null` from
 * `defaultRowTrials` where there are no workers (tests, a browser without them): the layout then chooses on this thread, as before.
 */
import type { RowTrial } from '../../layout/physics';
import type { RowAnswer, RowJob } from '../rows.worker';

export interface RowTrials {
  /** The start's number for the trial, answered later; null where it can't be asked (the caller chooses here). Rejects if the job fails. */
  ask(trial: RowTrial): Promise<number> | null;
  destroy(): void;
}

class WorkerRowTrials implements RowTrials {
  #worker: Worker | null = null;
  #next = 0;
  readonly #waiting = new Map<number, { key: string; resolve: (code: number) => void; reject: (why: unknown) => void }>();
  /** The job asked for each shape, until it is answered. */
  readonly #byKey = new Map<string, Promise<number>>();

  ask(trial: RowTrial): Promise<number> | null {
    const asked = this.#byKey.get(trial.key);
    if (asked) return asked;
    const worker = this.#start();
    if (!worker) return null;
    const id = this.#next++;
    const answer = new Promise<number>((resolve, reject) => {
      this.#waiting.set(id, { key: trial.key, resolve, reject });
      try {
        worker.postMessage({ id, model: trial.model, opts: trial.opts } satisfies RowJob);
      } catch (why) {
        this.#waiting.delete(id);
        reject(why);
      }
    });
    this.#byKey.set(trial.key, answer);
    // (the shape is free to be asked again once this one is over, answered or not)
    const over = () => this.#byKey.get(trial.key) === answer && this.#byKey.delete(trial.key);
    answer.then(over, over);
    return answer;
  }

  #start(): Worker | null {
    if (this.#worker) return this.#worker;
    let worker: Worker;
    try {
      worker = new Worker(new URL('../rows.worker.ts', import.meta.url), { type: 'module' });
    } catch {
      return null;
    }
    worker.onmessage = (e: MessageEvent<RowAnswer>) => {
      const job = this.#waiting.get(e.data.id);
      this.#waiting.delete(e.data.id);
      job?.resolve(e.data.code);
    };
    worker.onerror = () => {
      // (every job in flight fails, and the next asks start a worker afresh)
      const jobs = [...this.#waiting.values()];
      this.#waiting.clear();
      worker.terminate();
      if (this.#worker === worker) this.#worker = null;
      for (const j of jobs) j.reject(new Error('the rows worker failed'));
    };
    return (this.#worker = worker);
  }

  destroy(): void {
    this.#worker?.terminate();
    this.#worker = null;
    for (const j of this.#waiting.values()) j.reject(new Error('the rows worker was stopped'));
    this.#waiting.clear();
  }
}

/** The worker's trials, or null where there are no workers. */
export const defaultRowTrials = (): RowTrials | null => (typeof Worker === 'undefined' ? null : new WorkerRowTrials());
