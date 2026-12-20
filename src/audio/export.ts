/**
 * A piece rendered through cells' render (#755, #519): `pieceAudio` and `writeWav` (decision 062), what cells' live
 * player plays, in a worker (`export.worker.ts`) so a long piece doesn't hold the page: as a WAV to save, or a stretch
 * of it for the time view's waveform.
 */
import { codeShifts, type CompileResult, compileSource, pieceAudio, resolveSeed, writeWav } from '@yggi/cells';
import type { PieceSource } from './engine';

/** What the worker is asked: the piece's text and what its compile reads (as the page's: `PieceSource`). */
export type ExportAsk = PieceSource;

/** What it answers: the WAV's bytes and its loudness (dB), or why not. */
export type Exported =
  | { readonly ok: true; readonly bytes: Uint8Array; readonly seconds: number; readonly rms: number; readonly peak: number; readonly diagnostics: number }
  | { readonly ok: false; readonly why: string };

/** A stretch of the piece, without what rings after it: `seconds` from `from`, what is switched off (graph ids) silent. */
export interface StretchAsk extends PieceSource {
  readonly stretch: { readonly from: number; readonly seconds: number; readonly muted: readonly string[] };
}

/** What it answers: the stretch's channels at their rate, or why not. */
export type Stretched = { readonly ok: true; readonly sampleRate: number; readonly channels: readonly Float32Array[] } | { readonly ok: false; readonly why: string };

const exportWorker = () => new Worker(new URL('./export.worker.ts', import.meta.url), { type: 'module' });

/** Ask a worker of its own (closed once it answers). */
function asked<T>(ask: ExportAsk | StretchAsk, makeWorker: () => Worker): Promise<T | { ok: false; why: string }> {
  return new Promise((done) => {
    const worker = makeWorker();
    worker.onmessage = (e: MessageEvent<T>) => (worker.terminate(), done(e.data));
    worker.onerror = (e) => (worker.terminate(), done({ ok: false, why: e.message || 'the worker failed' }));
    worker.postMessage(ask);
  });
}

/** The piece as cells renders it, as a WAV, worked out in a worker of its own. */
export function exportWav(source: ExportAsk, makeWorker: () => Worker = exportWorker): Promise<Exported> {
  return asked<Exported>(source, makeWorker);
}

/** A stretch of the piece as cells renders it, worked out in a worker of its own (the time view renders a long piece a stretch at a time). */
export function renderStretch(ask: StretchAsk, makeWorker: () => Worker = exportWorker): Promise<Stretched> {
  return asked<Stretched>(ask, makeWorker);
}

/** The piece compiled as the page compiles it: the seed library, the person's own fragments, its lockfile. */
function compiled(ask: PieceSource): CompileResult {
  const own = new Map(ask.mine ?? []);
  return compileSource(ask.code, ask.env, {
    resolve: (id, hash) => resolveSeed(id, hash) ?? own.get(id) ?? null,
    ...(ask.locked?.length ? { locked: ask.locked } : {}),
    ...(ask.trim !== undefined && ask.trim !== 1 ? { trim: ask.trim } : {}),
  });
}

const why = (result: CompileResult) => result.diagnostics.find((d) => d.severity === 'error')?.message ?? 'it does not compile';

/** A stretch rendered (what the worker runs for a `StretchAsk`). */
export function stretchOf(ask: StretchAsk): Stretched {
  try {
    const result = compiled(ask);
    if (!result.ok) return { ok: false, why: why(result) };
    const { from, seconds, muted } = ask.stretch;
    const audio = pieceAudio(result, codeShifts(result), { from, seconds, tail: 0, muted: new Set(muted), sampleRate: ask.env?.SAMPLE_RATE ?? 44100 });
    return { ok: true, sampleRate: audio.sampleRate, channels: audio.mix };
  } catch (err) {
    return { ok: false, why: err instanceof Error ? err.message : String(err) };
  }
}

/** The render itself (what the worker runs for an `ExportAsk`): compiled as the page compiles it, rendered and written by cells. */
export function exportOf(ask: ExportAsk): Exported {
  try {
    const result = compiled(ask);
    if (!result.ok) return { ok: false, why: why(result) };
    const audio = pieceAudio(result, codeShifts(result), { sampleRate: ask.env?.SAMPLE_RATE ?? 44100 });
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
