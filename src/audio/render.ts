/**
 * A piece rendered offline by cells (`pieceAudio`, decision 062): the sound its live player plays and the export writes,
 * faster than real time. For measuring what a test can't hear (loudness, peaks, clipping: `window.cellStudio`), and how
 * much of a piece to render.
 */
import { type CompileResult, pieceAudio, type Shifts } from '@yggi/cells';
import { pieceTime } from '@yggi/cells/inspect';

/** A sound as rendered: its channels at its rate. */
export interface Sound {
  readonly sampleRate: number;
  readonly channels: readonly Float32Array[];
}

const RATE = 44100;

/** How much of a piece to render: all of it if it ends (10 minutes at most), else one cycle (a minute at most). */
export function renderLength(result: CompileResult): number {
  const t = pieceTime(result);
  if (t.ends !== null) return Math.min(600, t.ends);
  return Math.min(60, t.cycle ?? 60);
}

/** A compiled piece, rendered by cells: its length (or the given seconds) and what rings after. `muted`: what is switched off (graph ids; the piece's `off` cells by default), as in playback. */
export function renderPiece(result: CompileResult, shifts: Shifts, seconds?: number, muted: ReadonlySet<string> = result.off): Sound {
  const audio = pieceAudio(result, shifts, { seconds: seconds ?? renderLength(result), sampleRate: RATE, muted });
  return { sampleRate: audio.sampleRate, channels: audio.mix };
}

/** A sound's loudness (RMS, dB below full scale), its peak, and how many samples reached the ceiling. */
export function loudness(sound: Sound): { rms: number; peak: number; clipped: number } {
  let sum = 0;
  let top = 0;
  let clipped = 0;
  let n = 0;
  for (const d of sound.channels)
    for (let i = 0; i < d.length; i++) {
      const v = Math.abs(d[i]!);
      sum += v * v;
      if (v > top) top = v;
      if (v >= 0.999) clipped++;
      n++;
    }
  const db = (x: number) => (x > 0 ? 20 * Math.log10(x) : -Infinity);
  return { rms: db(Math.sqrt(sum / Math.max(1, n))), peak: db(top), clipped };
}

/** A hash of a sound's samples (FNV-1a over their bits): equal hashes, the same sound to the last bit. */
export function sampleHash(sound: Sound): string {
  let h = 0x811c9dc5;
  for (const d of sound.channels) {
    const bits = new Uint32Array(Float32Array.from(d).buffer);
    for (let i = 0; i < bits.length; i++) h = Math.imul(h ^ bits[i]!, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** The level (RMS of all channels) of each block of `size` samples: a coarse print of a sound, to compare two renders. */
export function blockLevels(sound: Sound, size = 2048): number[] {
  const chs = sound.channels;
  const length = chs[0]?.length ?? 0;
  const out: number[] = [];
  for (let at = 0; at < length; at += size) {
    let sum = 0;
    const end = Math.min(length, at + size);
    for (const d of chs) for (let i = at; i < end; i++) sum += d[i]! * d[i]!;
    out.push(Math.sqrt(sum / ((end - at) * chs.length)));
  }
  return out;
}
