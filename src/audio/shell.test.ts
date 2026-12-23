import { afterEach, beforeEach, describe, expect, it, onTestFinished, vi } from 'vitest';
import { codeShifts, plan } from '@yggi/cells';
import { compilePiece } from '../compile';
import { transportClock } from './clock.svelte';

/** What the page asked of the shell, call by call: cells' live player stood in for (no audio in node). */
const calls: [string, ...unknown[]][] = [];
const fake = {
  context: {
    currentTime: 1,
    outputLatency: 0,
    state: 'running',
    sampleRate: 48000,
    resume: async () => {},
    createGain: () => ({ gain: { value: 1 }, connect() {} }),
    destination: {},
  },
  sampleRate: 48000,
  latency: 0.032,
  fallback: null,
  heard: () => null,
  onsets: () => [],
  /** The worklet's clock: the player's frame less the context's, 9 s, where a test sets it. */
  clock: null as { frame: number; context: number } | null,
  stats: async () => ({ clock: fake.clock, rendered: 97536 }),
  close: async () => void calls.push(['close']),
  load: async (code: string, at?: number, how?: object) => (
    calls.push(how && 'fed' in how ? ['load', how, code, at] : ['load', how ?? null]),
    { ok: true, diagnostics: [], at: 2, ...(how && 'from' in how ? { from: (how as { from: number }).from } : {}) }
  ),
  play: async (at?: number) => (calls.push(at === undefined ? ['play'] : ['play', at]), { ok: true, frame: at === undefined ? 96000 : Math.round(at * 48000) }),
  pause: async () => (calls.push(['pause']), { ok: true, frame: 144000 }),
  tap: async (source: string, ask?: object) => (calls.push(['tap', source, ask ?? null]), { ok: !source.startsWith('voice:mixer') }),
  untap: async () => ({ ok: true }),
  press: async (...a: unknown[]) => (calls.push(['press', ...a]), { ok: true, frame: 0 }),
  release: async (...a: unknown[]) => (calls.push(['release', ...a]), { ok: true, frame: 0 }),
  strike: async (...a: unknown[]) => (calls.push(['strike', ...a]), { ok: true, frame: 0 }),
  damp: async (...a: unknown[]) => (calls.push(['damp', ...a]), { ok: true, frame: 0 }),
  bow: async (...a: unknown[]) => (calls.push(['bow', ...a]), { ok: true, frame: 0 }),
  grab: async (...a: unknown[]) => (calls.push(['grab', ...a]), { ok: true, frame: 0 }),
  scrub: async (...a: unknown[]) => (calls.push(['scrub', ...a]), { ok: true, frame: 0 }),
  lay: async (...a: unknown[]) => (calls.push(['lay', ...a]), { ok: true, frame: 0 }),
};
vi.mock('@yggi/cells/web', () => ({ HANDS_RING: 1536, createLivePlayer: async () => fake }));
vi.stubGlobal(
  'AudioContext',
  class {
    constructor() {
      return fake.context;
    }
  },
);
const { ShellPlayer } = await import('./shell');

const SOURCE = '&bar meter("4/4") step=120bpm\n&tune step=8n 0 2 4 7\n&lead s=saw loop=C4\n&mixer mix=1 [&lead]\n&out map=sample [&tune * &mixer * .5]\n';
const make = () => {
  const p = new ShellPlayer(() => ({ postMessage() {} }) as unknown as Worker);
  const r = compilePiece(SOURCE, { SAMPLE_RATE: 48000, A4: 440 });
  p.load(plan(r, codeShifts(r)), { code: SOURCE });
  return p;
};
const settle = () => new Promise((done) => setTimeout(done, 0));

describe("cells' live player, as the app plays it (#755)", () => {
  beforeEach(() => ((calls.length = 0), (fake.clock = null), (transportClock.state = 'stopped'), (transportClock.seconds = 0)));
  afterEach(() => (transportClock.state = 'stopped'));

  it('loads the piece standing when it wakes, plays on from there, and pauses where it is heard', async () => {
    const p = make();
    await p.start(0);
    expect(calls.filter((c) => c[0] !== 'tap')).toEqual([['load', { paused: true, from: 0 }], ['play']]);
    expect(transportClock.state).toBe('playing');
    p.pause();
    await settle();
    expect(transportClock.state).toBe('paused');
    expect(calls.at(-1)).toEqual(['pause']);
  });

  it("hands each load the piece's trim (cells #1215), and loads the same text again when only its trim moves", async () => {
    const p = make();
    const r = compilePiece(SOURCE, { SAMPLE_RATE: 48000, A4: 440 });
    p.load(plan(r, codeShifts(r)), { code: SOURCE, trim: 4.04 });
    await p.start(0);
    expect(calls.filter((c) => c[0] === 'load')).toEqual([['load', { paused: true, from: 0, trim: 4.04 }]]);
    p.load(plan(r, codeShifts(r)), { code: SOURCE, trim: 4.04 });
    await settle();
    expect(calls.filter((c) => c[0] === 'load')).toHaveLength(1);
    p.load(plan(r, codeShifts(r)), { code: SOURCE });
    await settle();
    expect(calls.filter((c) => c[0] === 'load').at(-1)).toEqual(['load', null]);
    p.stop();
  });

  it('starts a piece moved while it stood from where it was moved to, a seek', async () => {
    const p = make();
    p.scroll(0, 5, false);
    expect(transportClock.state).toBe('paused');
    await p.start(5);
    expect(calls.filter((c) => c[0] !== 'tap').slice(-2)).toEqual([['load', { paused: true, from: 5 }], ['play']]);
  });

  it('jumps while playing: the piece loaded standing where it jumps to, then played on from there (a load while paused stands)', async () => {
    const p = make();
    await p.start(0);
    p.pause();
    await p.start(7);
    expect(calls.filter((c) => c[0] !== 'tap').slice(-3)).toEqual([['pause'], ['load', { paused: true, from: 7 }], ['play']]);
    expect(transportClock.state).toBe('playing');
  });

  it('with a MIDI output plugged in, starts 0.1 s past what is rendered and sends the first window at once, ahead of its time (#780)', async () => {
    // (the context is at 1 s, the player heard at 2 s, rendered to 2.032 s)
    fake.clock = { frame: 96_000, context: 48_000 };
    const p = make();
    const played = '&bar meter("4/4") step=120bpm\n&tune step=8n 0 2 4 7\n&lead s=saw loop=C4\n&out map=sample [&tune * &lead * .5]\n';
    const r = compilePiece(played, { SAMPLE_RATE: 48000, A4: 440 });
    p.load(plan(r, codeShifts(r)), { code: played });
    const play = vi.fn();
    p.sink = { plugged: true, play, stop: () => {} };
    await p.start(0);
    expect(calls.at(-1)).toEqual(['play', 2.132]);
    expect(play).toHaveBeenCalled();
    const [, events] = play.mock.calls[0]! as [unknown, { at: number }[]];
    // (its first note at the context's 1.132 s: 0.132 s ahead of it)
    expect(events[0]!.at).toBeCloseTo(1.132, 6);
    p.stop();
    // (no output plugged in: Play is as soon as it can be)
    calls.length = 0;
    p.sink = { plugged: false, play, stop: () => {} };
    await p.start(0);
    expect(calls.at(-1)).toEqual(['play']);
  });

  it('sends a key in semitones from C4 and its velocity over 127, and lets it go on the same key', async () => {
    const p = make();
    const id = p.press('lead', 440, 127);
    expect(transportClock.state).toBe('paused');
    await settle();
    p.release(id);
    await settle();
    const [press, release] = calls.filter((c) => c[0] === 'press' || c[0] === 'release');
    expect(press![1]).toBe('lead');
    expect(press![2]).toBeCloseTo(9, 3);
    expect(press![3]).toBe(1);
    expect(release).toEqual(['release', 'lead', press![2], undefined]);
  });

  it('says what is being rendered, and lays a press and a release at a second of it (#784)', async () => {
    const p = make();
    expect(p.rendering()).toBeNull();
    fake.clock = { frame: 480_000, context: 48_000 };
    await p.start(3);
    await settle();
    // (the context's 1 s is the player's 10 s, rendered a ring ahead; the piece's 3 s fell on its 2 s)
    p.rendering();
    await settle();
    const now = p.rendering()!;
    expect([now.at, now.piece]).toEqual([expect.closeTo(10.032, 6), expect.closeTo(11.032, 6)]);
    const id = p.press('lead', 440, 127, 10.1);
    await settle();
    p.release(id, 10.2);
    await settle();
    expect(calls.filter((c) => c[0] === 'press' || c[0] === 'release').map((c) => c.at(-1))).toEqual([10.1, 10.2]);
    p.pause();
    expect(p.rendering()!.piece).toBeNull();
  });

  it('lays each hand on the shell: strike, damp, bow, and once awake grab and scrub', async () => {
    const p = make();
    p.strike('res', 0.5, 1);
    p.damp('res', true);
    p.bow('res', 0.3);
    await settle();
    p.grab('belt', 0.5);
    p.scrub('tape', 2);
    await settle();
    expect(calls.filter((c) => !['tap', 'load'].includes(c[0]))).toEqual([
      ['strike', 'res', 0.5, 1],
      ['damp', 'res', true],
      ['bow', 'res', 0.3],
      ['grab', 'belt', 0.5],
      ['scrub', 'tape', 2],
    ]);
  });

  it("taps what a view names: a voice, a mix cell's sum, the card's mix, asking only for what the view reads", async () => {
    const p = make();
    await p.start(0);
    calls.length = 0;
    p.waveform('lead');
    p.freqs('mixer');
    p.waveform('out');
    await settle();
    await settle();
    expect(calls).toEqual([
      ['tap', 'voice:lead', { wave: 2048 }],
      ['tap', 'voice:mixer', { spectrum: 8192, smoothing: 0.5 }],
      ['tap', 'mix', { wave: 2048 }],
      ['tap', 'mix:mixer', { spectrum: 8192, smoothing: 0.5 }],
    ]);
  });
  it('follows a feed (decision 141): each text loaded fed where its first window is heard, every window laid there stretched; Pause ends it and the piece stands again', async () => {
    const clock = vi.spyOn(performance, 'now').mockReturnValue(5_000);
    onTestFinished(() => clock.mockRestore());
    fake.clock = { frame: 480_000, context: 48_000 };
    const p = make();
    const r = compilePiece(SOURCE, { SAMPLE_RATE: 48000, A4: 440 });
    const pl = plan(r, codeShifts(r));
    const win = { from: 0, to: 1, events: [], tapes: [] };
    let asks = 0;
    // (a window of A heard 1 s from now, stretched; then one of B 2.5 s from now)
    await p.feed({
      next: () =>
        [[{ plan: pl, code: 'A', window: win, time: 6, scale: 1.5, starts: { bar: 3, switched: false } }], [{ plan: pl, code: 'B', window: win, time: 7.5, scale: 1 }]][asks++] ??
        [],
    });
    expect(transportClock.state).toBe('playing');
    await settle();
    p.layAhead();
    p.layAhead();
    // (heard now: the context's 1 s and the worklet's 9 s ahead of it; a window 1 s from now is the player's 11 s)
    expect(calls.filter((c) => (c[0] === 'load' && c[2] !== undefined) || c[0] === 'lay')).toEqual([
      ['load', { fed: true }, 'A', 11],
      ['lay', win, 11, 1.5],
      ['load', { fed: true }, 'B', 12.5],
      ['lay', win, 12.5, 1],
    ]);
    expect(p.barsLaid).toEqual([{ bar: 3, switched: false, at: 2 }]);
    p.pause();
    await settle();
    expect(transportClock.state).toBe('paused');
    expect(calls.at(-1)).toEqual(['load', { paused: true, from: 0 }]);
    // (Play then plays the piece loaded again, standing where it stood: not the session's text)
    calls.length = 0;
    await p.start(0);
    expect(calls.filter((c) => c[0] !== 'tap')).toEqual([['play']]);
  });

  it('a turntable turned by hand while it stands lays the notes it passes into the paused piece at once, spread over how long the hand took', async () => {
    const p = make();
    const played = '&bar meter("4/4") step=120bpm\n&tune step=8n 0 2 4 7\n&lead s=saw loop=C4\n&out map=sample [&tune * &lead * .5]\n';
    const r = compilePiece(played, { SAMPLE_RATE: 48000, A4: 440 });
    p.load(plan(r, codeShifts(r)), { code: played });
    await p.start(0);
    p.pause();
    await settle();
    calls.length = 0;
    // (forward over the first second: 0 2 4 7 at 8n, 120 bpm, are 0, .25, .5, .75)
    p.scroll(0, 1, true);
    const laid = calls.filter((c) => c[0] === 'lay');
    expect(laid).toHaveLength(1);
    const [, w, at, scale] = laid[0] as [string, { events: { at: number }[] }, undefined, number];
    expect(at).toBeUndefined();
    expect(w.events.map((e) => e.at)).toEqual([0, 0.25, 0.5, 0.75]);
    // (the first turn is taken as 16 ms: the second of piece passed in 16 ms)
    expect(scale).toBeCloseTo(0.02);
    // (backward, the nearest the hand started first)
    calls.length = 0;
    p.scroll(1, 0.5, true);
    const back = calls.find((c) => c[0] === 'lay') as [string, { events: { at: number }[] }];
    expect(back[1].events.map((e) => e.at)).toEqual([0.25, 0.5]);
    // (not by hand: nothing laid)
    calls.length = 0;
    p.scroll(0.5, 0, false);
    expect(calls.filter((c) => c[0] === 'lay')).toEqual([]);
  });
});
