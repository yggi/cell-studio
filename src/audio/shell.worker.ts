/// <reference lib="webworker" />
// cells' live player in a worker (#755): the shell's `serve`, its `from` lines read through the seed library and the
// person's own fragments, as the engine's worker reads them (engine.ts `workerHost`, #626).
import { resolveSeed } from '@yggi/cells';
import { serve, type WorkerScope } from '@yggi/cells/web/worker';
import type { MineMessage } from './engine';
import type { FedFragmentsMessage } from './shell';

let mine = new Map<string, string>();
/** A followed session's fragments, by id, as its score locks them (decision 141's fed texts): read before the seed. */
let fed = new Map<string, string>();
const scope: WorkerScope = {
  postMessage: (message, transfer) => self.postMessage(message, transfer ?? []),
  // (the person's fragments, sent before a load, are this app's own message: the shell never sees them)
  addEventListener: (type, listener) =>
    self.addEventListener(type, (e: MessageEvent) => {
      const m = e.data as MineMessage | { type?: unknown };
      if (m && m.type === 'mine') mine = new Map((m as MineMessage).filed);
      else if (m && m.type === 'fed-fragments') fed = new Map((m as FedFragmentsMessage).fragments);
      else listener(e);
    }),
};
serve(scope, { resolve: (id, hash) => fed.get(id) ?? resolveSeed(id, hash) ?? mine.get(id) ?? null });
