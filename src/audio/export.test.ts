import { describe, expect, it } from 'vitest';
import { exportOf, exportWav, stretchOf, type Exported } from './export';

const ENV = { SAMPLE_RATE: 44100, A4: 440 };
const TUNE = '&bar meter("4/4") step=120bpm laps=1\n&tune step=4n 0 2 4 7\n&lead s=sine loop=C4\n&out map=sample [&tune * &lead * .5]\n';

describe('a piece rendered to WAV by cells (#755, #519)', () => {
  it('renders the piece as cells does, its loudness said, as a WAV file', () => {
    const r = exportOf({ code: TUNE, env: ENV });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(new TextDecoder().decode(r.bytes.slice(0, 4))).toBe('RIFF');
    expect(new TextDecoder().decode(r.bytes.slice(8, 12))).toBe('WAVE');
    expect(r.seconds).toBeGreaterThan(2);
    expect(r.peak).toBeLessThan(0);
    expect(r.rms).toBeGreaterThan(-60);
    expect(r.diagnostics).toBe(0);
  });

  it("reads a from line through the person's own fragments, and says why a piece that doesn't compile isn't rendered", () => {
    const own = exportOf({
      code: '&bar meter("4/4") step=120bpm laps=1\n&tune from mine_tune\n&lead s=sine loop=C4\n&out map=sample [&tune * &lead * .5]\n',
      env: ENV,
      mine: [['mine_tune', '&tune step=4n 0 2 4 7']],
    });
    expect(own.ok).toBe(true);
    const broken = exportOf({ code: '&lead loop=&nowhere\n', env: ENV });
    expect(broken).toEqual({ ok: false, why: expect.stringContaining('nowhere') });
  });

  it("is as loud as its file's trim makes it (cells #1215): a gain of .5 about 6 dB down, nothing else changed", () => {
    const [plain, trimmed] = [exportOf({ code: TUNE, env: ENV }), exportOf({ code: TUNE, env: ENV, trim: 0.5 })];
    if (!plain.ok || !trimmed.ok) throw new Error('not rendered');
    expect(trimmed.seconds).toBe(plain.seconds);
    expect(trimmed.rms - plain.rms).toBeCloseTo(20 * Math.log10(0.5), 1);
    expect(trimmed.peak - plain.peak).toBeCloseTo(20 * Math.log10(0.5), 1);
  });

  it('asks a worker of its own, closed once it answers', async () => {
    const said: unknown[] = [];
    let closed = false;
    const worker = {
      onmessage: null as ((e: { data: Exported }) => void) | null,
      onerror: null,
      postMessage(m: unknown) {
        said.push(m);
        queueMicrotask(() => this.onmessage?.({ data: { ok: false, why: 'stood in' } }));
      },
      terminate: () => void (closed = true),
    };
    expect(await exportWav({ code: TUNE }, () => worker as unknown as Worker)).toEqual({ ok: false, why: 'stood in' });
    expect(said).toEqual([{ code: TUNE }]);
    expect(closed).toBe(true);
  });
});

describe("a stretch of a piece rendered by cells, for the time view's waveform", () => {
  it('is the seconds asked from where asked, nothing ringing after, at the rate asked; what is switched off silent', () => {
    const r = stretchOf({ code: TUNE, env: ENV, stretch: { from: 0.5, seconds: 1, muted: [] } });
    expect(r.ok).toBe(true);
    if (!r.ok) return;
    expect(r.sampleRate).toBe(44100);
    expect(r.channels).toHaveLength(2);
    expect(r.channels[0]!.length).toBe(44100);
    expect(Math.max(...r.channels[0]!.map(Math.abs))).toBeGreaterThan(0.01);
    const off = stretchOf({ code: TUNE, env: ENV, stretch: { from: 0.5, seconds: 1, muted: ['cell:lead'] } });
    expect(off.ok && Math.max(...off.channels[0]!.map(Math.abs))).toBe(0);
  });
});
