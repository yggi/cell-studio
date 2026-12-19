/**
 * A piece rendered to WAV through cells' render (#755 step 3, #519): `pieceAudio` and `writeWav` (decision 062), what
 * cells' live player plays, in a worker (`export.worker.ts`) so a long piece doesn't hold the page. Used where the live
 * player is chosen (`?player=cells`); the own chain renders through Tone (`render.ts`).
 */
import { codeShifts, compileSource, pieceAudio, resolveSeed, writeWav } from '@yggi/cells';
import type { PieceSource } from './engine';

/** What the worker is asked: the piece's text and what its compile reads (as the page's: `PieceSource`). */
export type ExportAsk = PieceSource;

/** What it answers: the WAV's bytes and its loudness (dB), or why not. */
export type Exported =
  | { readonly ok: true; readonly bytes: Uint8Array; readonly seconds: number; readonly rms: number; readonly peak: number; readonly diagnostics: number }
  | { readonly ok: false; readonly why: string };

/** The piece as cells renders it, as a WAV, worked out in a worker of its own (closed once it answers). */
export function exportWav(source: ExportAsk, makeWorker: () => Worker = () => new Worker(new URL('./export.worker.ts', import.meta.url), { type: 'module' })): Promise<Exported> {
  return new Promise((done) => {
    const worker = makeWorker();
    worker.onmessage = (e: MessageEvent<Exported>) => (worker.terminate(), done(e.data));
    worker.onerror = (e) => (worker.terminate(), done({ ok: false, why: e.message || 'the worker failed' }));
    worker.postMessage(source satisfies ExportAsk);
  });
}

/** The render itself (what the worker runs): compiled as the page compiles it, rendered and written by cells. */
export function exportOf(ask: ExportAsk): Exported {
  const { code, env, locked, mine } = ask;
  const own = new Map(mine ?? []);
  try {
    const result = compileSource(code, env, { resolve: (id, hash) => resolveSeed(id, hash) ?? own.get(id) ?? null, ...(locked?.length ? { locked } : {}) });
    if (!result.ok) return { ok: false, why: result.diagnostics.find((d) => d.severity === 'error')?.message ?? 'it does not compile' };
    const audio = pieceAudio(result, codeShifts(result), { sampleRate: env?.SAMPLE_RATE ?? 44100 });
    return {
      ok: true,
      bytes: writeWav(audio.mix, audio.sampleRate),
      seconds: audio.mix[0].length / audio.sampleRate,
      rms: audio.loudness.rms,
      peak: audio.loudness.peak,
      diagnostics: audio.diagnostics.length,
    };
  } catch (err) {
    return { ok: false, why: err instanceof Error ? err.message : String(err) };
  }
}
