/// <reference lib="webworker" />
// A piece rendered to WAV by cells (#755, #519: `pieceAudio`, decision 062) in a worker, so a long piece doesn't hold
// the page: its text compiled as the page compiles it (the seed library, the person's own fragments, its lockfile).
import { exportOf, type ExportAsk } from './export';

self.onmessage = (e: MessageEvent<ExportAsk>) => {
  const r = exportOf(e.data);
  if (r.ok) self.postMessage(r, [r.bytes.buffer as ArrayBuffer]);
  else self.postMessage(r);
};
