// Repeatability guard (#37): every example rendered twice by cells' render (`pieceAudio`, what the live player plays and
// the export writes, #755), in Node: no browser and no build. Two things are checked:
//   1. The two renders agree block by block (the level of every 2048 samples) within TOL (default 1e-5, −100 dB); the
//      hash says whether they were bit-identical (cells' render is: no Math.random, its noise seeded by the cell).
//   2. A loudness ceiling (#92; the convention in docs/language/display.md, at the file's trim:): no sample clipped, the peak at or
//      under PEAK (−1 dB) and the average at or under RMS (−18 dB), over the seconds rendered. Only a ceiling: a short
//      render of a piece with a quiet start averages far under the −24 dB of the whole piece, so there is no floor.
//      A piece over it is listed in KNOWN_LOUD with its issue: it is still measured and printed, doesn't fail the run,
//      and is named once it is under the ceiling again, so its entry can go (none is, at the files' trims: cells #1215).
//
//   node tools/repeatable.mjs 6 [piece words…]
//
// Exit 1 on a piece that differs beyond TOL or one over the ceiling. The smoke workflow runs it on every PR
// (`node tools/repeatable.mjs 4`); `src/audio/repeatable.test.ts` is the cheap first line in `npm test` (no Math.random
// in our code that sounds).
import { readdirSync, readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { codeShifts, compileSource, EXAMPLES, pieceAudio, pieceMeta, resolveSeed } from '@yggi/cells';

const args = process.argv.slice(2);
const secs = Number(args.find((a) => /^\d+(\.\d+)?$/.test(a)) ?? 6);
const TOL = Number(process.env.TOL ?? 1e-5);
const PEAK = Number(process.env.PEAK ?? -1);
const RMS = Number(process.env.RMS ?? -18);
/** @type {Record<string, string>} */
const KNOWN_LOUD = {};
const words = args.filter((a) => !/^\d+(\.\d+)?$/.test(a)).map((w) => w.toLowerCase());
const files = readdirSync('node_modules/@yggi/cells/examples')
  .filter((f) => f.endsWith('.md'))
  .sort()
  .filter((f) => !words.length || words.some((w) => f.includes(w)));

/** The level of every 2048 frames over both channels, as the page's `blockLevels` (src/audio/render.ts). */
const blockLevels = (mix, size = 2048) => {
  const out = [];
  for (let at = 0; at < mix[0].length; at += size) {
    const end = Math.min(mix[0].length, at + size);
    let sum = 0;
    for (const d of mix) for (let i = at; i < end; i++) sum += d[i] * d[i];
    out.push(Math.sqrt(sum / ((end - at) * mix.length)));
  }
  return out;
};

/** cells' render of a piece file's cells block, as the page's `cellStudio.render` answers. */
const render = (file) => {
  // (the example's text as cells reads its file: frontmatter, its lockfile, its cells block)
  const text = readFileSync(`node_modules/@yggi/cells/examples/${file}`, 'utf8');
  const source = Object.values(EXAMPLES).find((x) => x.file === text)?.source ?? text;
  // (at its file's trim, as the page plays and exports it: cells #1215)
  const r = compileSource(source, { SAMPLE_RATE: 44100, A4: 440 }, { resolve: resolveSeed, trim: pieceMeta(text)?.trim ?? 1 });
  const audio = pieceAudio(r, codeShifts(r), { seconds: secs, sampleRate: 44100 });
  const hash = createHash('sha1');
  for (const d of audio.mix) hash.update(Buffer.from(d.buffer, d.byteOffset, d.byteLength));
  return { hash: hash.digest('hex'), blocks: blockLevels(audio.mix), rms: audio.loudness.rms, peak: audio.loudness.peak, clipped: audio.loudness.clipped };
};

let bad = 0;
let loud = 0;
const quietAgain = [];
const knownOver = [];
for (const f of files) {
  const a = render(f);
  const b = render(f);
  // (how far apart: the largest difference in block level)
  const apart = a.blocks.length !== b.blocks.length ? 1 : Math.max(0, ...a.blocks.map((x, i) => Math.abs(x - b.blocks[i])));
  const dB = apart > 0 ? `${(20 * Math.log10(apart)).toFixed(0)} dB` : '0';
  if (apart > TOL) bad++;
  const over = [
    a.clipped > 0 && `${a.clipped} samples clipped`,
    a.peak > PEAK && `peak ${a.peak.toFixed(1)} dB over ${PEAK}`,
    a.rms > RMS && `average ${a.rms.toFixed(1)} dB over ${RMS}`,
  ].filter(Boolean);
  const knownLoud = KNOWN_LOUD[f];
  if (over.length && !knownLoud) loud++;
  if (!over.length && knownLoud) quietAgain.push(`${f} (${knownLoud})`);
  if (over.length && knownLoud) knownOver.push(`${f} (${knownLoud})`);
  const level = `rms ${a.rms.toFixed(1)} peak ${a.peak.toFixed(1)}`;
  const how = a.hash === b.hash ? 'bit-identical' : `largest block difference ${dB}, first at ${((a.blocks.findIndex((x, i) => x !== b.blocks[i]) * 2048) / 44100).toFixed(2)} s`;
  console.error(
    `${apart <= TOL ? 'same ' : 'DIFF '} ${f.padEnd(28)} ${level.padEnd(22)} ${how}${over.length ? `  ${knownLoud ? `LOUD, known (${knownLoud})` : 'LOUD'}: ${over.join(', ')}` : ''}`,
  );
}
if (quietAgain.length) console.error(`under the loudness ceiling again, so KNOWN_LOUD's entry can go: ${quietAgain.join(', ')}`);
const fail = bad || loud;
console.error(
  fail
    ? [
        bad && `${bad} of ${files.length} pieces differ between two renders`,
        loud && `${loud} of ${files.length} pieces over the loudness ceiling (peak ${PEAK} dB, average ${RMS} dB, no clipping)`,
      ]
        .filter(Boolean)
        .join('; ')
    : `all ${files.length} pieces render the same twice (within ${(20 * Math.log10(TOL)).toFixed(0)} dB) and are under the loudness ceiling${knownOver.length ? ` but the known ${knownOver.join(', ')}` : ''}`,
);
process.exit(fail ? 1 : 0);
