import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { codeShifts } from '@yggi/cells';
import { compilePiece } from '../../compile';
import { Keys, type Hands } from './keys.svelte';
import { Processor, controlName } from './processor.svelte';

const store = new Map<string, string>();
beforeEach(() => {
  store.clear();
  vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) });
  vi.useFakeTimers({ toFake: ['setInterval', 'clearInterval'] });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

const SONG = '&bar meter("4/4") step=120bpm\n&tune step=4n 0 2 4 7\n&lead s=sine loop=C4\n&out map=sample [&tune * &lead]\n';

/** Keys whose hands write down what they are asked, on a clock the test moves (`to`); `piece`: where the piece plays, or null. */
async function made({ code = SONG, piece = null as number | null, awake = true } = {}) {
  const program = compilePiece(code);
  const clock = { at: 10, piece, awake };
  const asked: { on: boolean; key: number; at: number | undefined; id: number }[] = [];
  const keyOf = new Map<number, number>();
  let id = 0;
  const hands: Hands = {
    press: (_voice, freq, _velocity, at) => {
      const key = Math.round(69 + 12 * Math.log2(freq / 440));
      keyOf.set(++id, key);
      asked.push({ on: true, key, at, id });
      return id;
    },
    release: (i, at) => void asked.push({ on: false, key: keyOf.get(i)!, at, id: i }),
    onKeysCut: null,
    rendering: () => (clock.awake ? { at: clock.at, piece: clock.piece } : null),
    ready: vi.fn(),
  };
  const midi = { hear: () => () => {}, thruOf: () => [], sendTo: () => {}, drumsFrom: () => ({}) as never };
  const keys = new Keys({ program, shifts: codeShifts(program), env: { A4: 440 } }, hands, midi);
  const go = async (name: Parameters<Keys['goThrough']>[0]) => {
    keys.goThrough(name);
    await vi.waitFor(() => expect(name === null || keys.processor.text !== null).toBe(true));
  };
  const to = (seconds: number) => {
    while (clock.at < seconds - 1e-9) {
      clock.at += 0.01;
      if (clock.piece !== null) clock.piece += 0.01;
      vi.advanceTimersByTime(10);
    }
  };
  const ons = () => asked.filter((a) => a.on);
  return { keys, hands, asked, ons, clock, go, to };
}

describe('the keys through a processor (#784)', () => {
  it('sounds what the processor plays on the armed voice, ahead of its time, and lets it all go with the keys', async () => {
    const { keys, asked, ons, to, go, clock } = await made();
    await go('Chords');
    keys.press(60);
    // (Chords' default, a seventh on the key held)
    expect(ons().map((a) => a.key)).toEqual([60, 64, 67, 71]);
    expect(ons().every((a) => a.at! >= clock.at && a.at! < clock.at + 0.05)).toBe(true);
    expect(keys.held.has(60)).toBe(true);
    expect([...keys.lit]).toContain('cell:lead');
    to(10.5);
    keys.release(60);
    to(10.6);
    expect(asked.filter((a) => !a.on).map((a) => a.key)).toEqual([60, 64, 67, 71]);
    expect(keys.lit.size).toBe(0);
    // (at rest: no timer left)
    expect(vi.getTimerCount()).toBe(0);
  });

  it('arpeggiates the keys in step with the piece playing, and again in step once the piece is moved', async () => {
    // (the piece 0.05 s into a bar of 2 s: its sixteenths fall at the player's 10.075, 10.2 …)
    const { keys, ons, to, go, clock } = await made({ piece: 0.05 });
    await go('Arpeggiator');
    keys.press(60);
    to(11);
    const off = (at: number, zero: number) => Math.abs((((at - zero) / 0.125) % 1) - Math.round(((at - zero) / 0.125) % 1)) * 0.125;
    const steady = ons().slice(1);
    expect(steady.length).toBeGreaterThan(6);
    expect(Math.max(...steady.map((a) => off(a.at!, 9.95)))).toBeLessThan(0.001);
    const before = ons().length;
    clock.piece! += 0.06;
    to(12);
    // (the first is struck where it starts again)
    const moved = ons().slice(before + 1);
    expect(moved.length).toBeGreaterThan(5);
    expect(Math.max(...moved.map((a) => off(a.at!, 9.95 - 0.06)))).toBeLessThan(0.001);
  });

  it('the pedal holds the keys the processor is given; All notes off and Stop let everything go', async () => {
    const { keys, asked, ons, to, go, hands } = await made();
    await go('Transpose');
    keys.sustain(true);
    keys.press(60);
    keys.release(60);
    to(10.3);
    expect(asked.filter((a) => !a.on)).toHaveLength(0);
    keys.panic();
    expect(asked.filter((a) => !a.on)).toHaveLength(ons().length);
    expect(vi.getTimerCount()).toBe(0);
    keys.press(64);
    hands.onKeysCut!();
    expect(asked.filter((a) => !a.on)).toHaveLength(ons().length);
    expect(keys.lit.size).toBe(0);
  });

  it('waits for the shell to wake, with the keys still held then', async () => {
    const { keys, ons, to, go, clock, hands } = await made({ awake: false });
    await go('Scale lock');
    keys.press(64);
    to(10.2);
    expect(ons()).toEqual([]);
    expect(hands.ready).toHaveBeenCalled();
    clock.awake = true;
    to(10.3);
    // (over C minor, its default: E goes down to E♭)
    expect(ons().map((a) => a.key)).toEqual([63]);
    // (a key let go before it woke never sounds)
    keys.panic();
    clock.awake = false;
    const before = ons().length;
    keys.press(60);
    keys.release(60);
    to(10.5);
    expect(ons()).toHaveLength(before);
    expect(vi.getTimerCount()).toBe(0);
  });

  it('none chosen, a key plays the voice itself at once; choosing one lets go of what is held', async () => {
    const { keys, asked, go } = await made();
    keys.press(60);
    expect(asked).toMatchObject([{ on: true, key: 60, at: undefined }]);
    await go('Chords');
    expect(asked.at(-1)).toMatchObject({ on: false, key: 60 });
    await go(null);
    keys.press(62);
    expect(asked.at(-1)).toMatchObject({ on: true, key: 62, at: undefined });
  });

  it('keeps the choice and its controls in this browser, and moves them while keys are held', async () => {
    const { keys, ons, go, to } = await made();
    await go('Transpose');
    keys.press(60);
    keys.processor.set('shift/param:value', 7);
    to(10.2);
    expect(ons().map((a) => a.key)).toEqual([60, 67]);
    const program = compilePiece(SONG);
    const again = new Processor({ program, shifts: codeShifts(program) }, { rendering: () => null, ready: () => {}, on: () => null, off: () => {} });
    await vi.waitFor(() => expect(again.controls.map((c) => [controlName(c), c.value])).toEqual([['shift', 7]]));
    again.reset();
    expect(again.controls[0]!.value).toBe(0);
    expect(again.moved).toBe(false);
  });

  it('latch plays nothing on once the keys are let go: the keys held are all it is given (docs/limits.md)', async () => {
    const { keys, ons, go, to } = await made();
    await go('Arpeggiator');
    keys.processor.set('arp/choice', 0);
    keys.press(60);
    to(10.5);
    keys.release(60);
    const before = ons().length;
    to(11.5);
    expect(ons().length).toBe(before);
  });

  it('names each control for the dock', async () => {
    const { keys, go } = await made();
    await go('Arpeggiator');
    expect(keys.processor.controls.map(controlName)).toEqual(['rate', 'gate', 'order', 'octaves', 'latch']);
    await go('Sequencer');
    expect(keys.processor.controls.map(controlName)).toEqual([
      'bar swing',
      'clock rate',
      'track shift',
      'track notes',
      'track velocity',
      'track gate',
      'track chance',
      'track bias',
      'track ratchet',
    ]);
  });
});
