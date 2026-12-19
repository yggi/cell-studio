/// <reference lib="webworker" />
// A piece rendered by cells (#755, #519: `pieceAudio`, decision 062) in a worker, so a long piece doesn't hold the page:
// its text compiled as the page compiles it (the seed library, the person's own fragments, its lockfile), as a WAV, or a
// stretch of it for the time view.
import { exportOf, stretchOf, type ExportAsk, type StretchAsk } from './export';

self.onmessage = (e: MessageEvent<ExportAsk | StretchAsk>) => {
  if ('stretch' in e.data) {
    const r = stretchOf(e.data);
    if (r.ok) self.postMessage(r, [...new Set(r.channels.map((c) => c.buffer as ArrayBuffer))]);
    else self.postMessage(r);
    return;
  }
  const r = exportOf(e.data);
  if (r.ok) self.postMessage(r, [r.bytes.buffer as ArrayBuffer]);
  else self.postMessage(r);
};
