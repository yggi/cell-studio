/**
 * A fresh graph's rows' order chosen off the main thread (#672): `bestRowOrder` lays the graph out six times, each for
 * `trial` ticks, and keeps the start that crosses least: 1.6 to 2.5 s for a followed song's text, which held the page. One
 * trial a message; the answer is the start's number (`startCode`). `layout/` is pure, so it runs here as it runs there.
 */
import { bestRowOrder, type RowTrial } from '../layout/physics';

export interface RowJob {
  readonly id: number;
  readonly model: RowTrial['model'];
  readonly opts: RowTrial['opts'];
}

export type RowAnswer = { readonly id: number; readonly code: number };

self.onmessage = (e: MessageEvent<RowJob>) => {
  const { id, model, opts } = e.data;
  postMessage({ id, code: bestRowOrder(model, opts) } satisfies RowAnswer);
};
