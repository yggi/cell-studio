// How near cells' render is to this app's own (#755's bound for its switch to cells' live player): every example, or
// those named, rendered offline for SECS seconds by the own chain (`window.cellStudio.render`, Tone in the page) and by
// cells (`pieceAudio`, which the live player plays block for block), and how far apart their levels are: the whole
// render's RMS, and the mean over 2048-frame blocks where both sound (> −60 dB). Prints one line an example, worst first,
// and the mean of the whole-render differences; fails past BOUND (0.25 dB) on average.
//
//   node tools/parity.mjs [seconds] [piece …]
import { preview } from 'vite';
import { chromium } from './profile/playwright.mjs';
import { freshBuild } from './fresh-build.mjs';
import { codeShifts, compileSource, EXAMPLES, pieceAudio, resolveSeed } from '@yggi/cells';

const BOUND = 0.25;
const [secs = '6', ...only] = process.argv.slice(2);
const SECS = Number(secs);
const RATE = 44100;
const keys = Object.keys(EXAMPLES).filter((k) => only.length === 0 || only.some((w) => k.includes(w)));
freshBuild();
const server = await preview({ preview: { port: 0, host: '127.0.0.1' }, logLevel: 'error' });
const browser = await chromium.launch({ args: ['--no-sandbox'] });
const page = await browser.newPage();
page.setDefaultTimeout(120_000);
await page.goto(server.resolvedUrls.local[0]);
await page.waitForFunction(() => window.cellStudio?.render);

/** RMS a block of 2048 frames, over both channels. */
const blocks = (mix, size = 2048) => {
  const out = [];
  for (let at = 0; at < mix[0].length; at += size) {
    const end = Math.min(mix[0].length, at + size);
    let sum = 0;
    for (const d of mix) for (let i = at; i < end; i++) sum += d[i] * d[i];
    out.push(Math.sqrt(sum / ((end - at) * mix.length)));
  }
  return out;
};
const rms = (bs) => Math.sqrt(bs.reduce((s, x) => s + x * x, 0) / Math.max(1, bs.length));
const dB = (a, b) => 20 * Math.log10(a / b);

const rows = [];
for (const key of keys) {
  const { source } = EXAMPLES[key];
  let row;
  try {
    const studio = (await page.evaluate(([s, n]) => window.cellStudio.render(s, n), [source, SECS])).blocks;
    const r = compileSource(source, { SAMPLE_RATE: RATE, A4: 440 }, { resolve: resolveSeed });
    if (!r.ok) throw new Error(`cells does not compile it: ${r.diagnostics.find((d) => d.severity === 'error')?.message}`);
    const audio = pieceAudio(r, codeShifts(r), { seconds: SECS, sampleRate: RATE });
    const cells = blocks(audio.mix);
    const n = Math.min(studio.length, cells.length);
    const both = [];
    for (let i = 0; i < n; i++) if (studio[i] > 1e-3 && cells[i] > 1e-3) both.push(Math.abs(dB(studio[i], cells[i])));
    const [a, b] = [rms(studio.slice(0, n)), rms(cells.slice(0, n))];
    row = {
      key,
      level: a > 1e-4 && b > 1e-4 ? dB(b, a) : a <= 1e-4 && b <= 1e-4 ? 0 : NaN,
      blocks: both.length ? both.reduce((s, x) => s + x, 0) / both.length : 0,
      diagnostics: audio.diagnostics?.length ?? 0,
    };
  } catch (e) {
    row = { key, level: NaN, blocks: NaN, diagnostics: 0, error: String(e.message ?? e).split('\n')[0] };
  }
  rows.push(row);
}
await browser.close();
await server.close();

rows.sort((x, y) => (Number.isNaN(y.level) ? Infinity : Math.abs(y.level)) - (Number.isNaN(x.level) ? Infinity : Math.abs(x.level)));
for (const r of rows)
  console.log(
    `${r.key.padEnd(24)} ${Number.isNaN(r.level) ? '   n/a' : `${r.level >= 0 ? '+' : ''}${r.level.toFixed(2)}`.padStart(6)} dB whole, ${r.blocks.toFixed(2)} dB a block${r.diagnostics ? `, ${r.diagnostics} diagnostics` : ''}${r.error ? `, ${r.error}` : ''}`,
  );
const known = rows.filter((r) => !Number.isNaN(r.level));
const mean = known.reduce((s, r) => s + Math.abs(r.level), 0) / Math.max(1, known.length);
console.log(`\n${rows.length} examples, ${SECS} s each: cells' render ${mean.toFixed(2)} dB from the own chain's on average (|whole-render level|), bound ${BOUND} dB`);
process.exit(mean <= BOUND && known.length === rows.length ? 0 : 1);
