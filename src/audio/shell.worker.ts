/// <reference lib="webworker" />
// cells' live player in a worker (#755): the shell's `serve`, its `from` lines read through the seed library and the
// person's own fragments, as the engine's worker reads them (engine.ts `workerHost`, #626).
import { resolveSeed } from '@yggi/cells';
import { serve, type WorkerScope } from '@yggi/cells/web/worker';
import type { MineMessage } from './engine';

let mine = new Map<string, string>();
const scope: WorkerScope = {
  postMessage: (message, transfer) => self.postMessage(message, transfer ?? []),
  // (the person's fragments, sent before a load, are this app's own message: the shell never sees them)
  addEventListener: (type, listener) =>
    self.addEventListener(type, (e: MessageEvent) => {
      const m = e.data as MineMessage | { type?: unknown };
      if (m && m.type === 'mine') mine = new Map((m as MineMessage).filed);
      else listener(e);
    }),
};
serve(scope, { resolve: (id, hash) => resolveSeed(id, hash) ?? mine.get(id) ?? null });
