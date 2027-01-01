import { describe, expect, it } from 'vitest';
import { codeShifts, compileSource, eventsBetween, plan } from '@yggi/cells';
import { formatLabel, labelText, lapsFilled } from './labels';
import { liveAt } from './live';
import { lapAt } from './owntime';
import { sentSince } from './signal';

/**
 * A piece of two sections at 120 bpm, a beat half a second: &a (a tune of 8 eighths, a level of 3 beats) is on for
 * beats 0–3, 5–8 and 10–13 of a form of 14 beats, &b between. Each pitch of the tune is its step, so a note names where it is.
 */
const source = (policy: string) => `&bar meter("4/4") step=120bpm
&parts step=4n &a &b
&a restart=${policy}
&form over=&parts step=4n 0@3 1@2 0@3 1@2 0@3 1
&tune step=&a*2 0 1 2 3 4 5 6 7
&swell step=&a map=amp .2 .5 .8
&other step=&b 0 1
&flute s=sine loop=C4
&oboe s=sine loop=C4
&out [&tune * &flute * &swell, &other * &oboe]`;
const compiled = (text: string) => {
  const result = compileSource(text);
  expect(result.diagnostics.filter((d) => d.severity === 'error')).toEqual([]);
  return { result, shifts: codeShifts(result) };
};
/** The three windows &a is on for, in seconds. */
const WINDOWS = [0, 2.5, 5] as const;
const LENGTH = 1.5;

describe("a switched section's playhead shows its own time (#29)", () => {
  it.each(['restart', 'resume', 'free'])('%s: the head is on the step that sounds, at 5 moments of each of 3 windows', (policy) => {
    const { result, shifts } = compiled(source(policy));
    const p = plan(result, shifts, new Set());
    const steps: number[] = [];
    for (const from of WINDOWS)
      for (const into of [0.05, 0.35, 0.7, 1.05, 1.4]) {
        const t = from + into * (LENGTH / 1.5);
        const sounding = eventsBetween(p, 0, t + 1e-6).filter((e) => e.voice === 'flute' && e.at <= t && t < e.at + 0.25);
        expect(sounding, `${policy} at ${t}`).toHaveLength(1);
        const step = Math.round(12 * Math.log2(sounding[0]!.freq / result.cells.get('flute')!.freq));
        expect(Math.floor(liveAt(result, shifts, new Set(), t).cells.get('tune')!.local! + 1e-6), `${policy} at ${t}`).toBe(step);
        steps.push(step);
      }
    // (and the three policies differ where the section comes on again: from the top, where it stopped, where it would be)
    expect([steps[5], steps[10]]).toEqual({ restart: [0, 0], resume: [6, 4], free: [2, 4] }[policy]);
  });

  it('its levels keep its time too, and its pulses', () => {
    const { result, shifts } = compiled(source('restart'));
    const at = (t: number) => liveAt(result, shifts, new Set(), t);
    for (const from of WINDOWS) {
      expect(at(from + 0.6).cells.get('swell')!.local).toBeCloseTo(1.2, 6);
      expect(at(from + 0.6).phases.get('swell')).toBeCloseTo(0.2, 6);
    }
  });

  it('what it sent along a wire starts with the section: nothing from before it came on', () => {
    const sent = (policy: string, t: number) => {
      const { result, shifts } = compiled(source(policy));
      return sentSince(result, shifts, 'tune', t, 1).map((s) => [+s.at.toFixed(3), s.local]);
    };
    expect(sent('restart', 2.9)).toEqual([
      [2.75, 1],
      [2.5, 0],
    ]);
    expect(sent('resume', 2.9)).toEqual([
      [2.75, 7],
      [2.5, 6],
    ]);
    expect(sent('free', 2.9)).toEqual([
      [2.75, 3],
      [2.5, 2],
      [2.25, 1],
      [2, 0],
      [1.75, 7],
    ]);
    // switched off, it sends nothing
    expect(sent('restart', 2)).toEqual([]);
  });

  it('a section named by step after step starts again at each, and its wire goes on through them', () => {
    const { result, shifts } = compiled(source('restart').replace('0@3 1@2', '0 0 0 1@2'));
    expect(sentSince(result, shifts, 'tune', 0.85, 0.6).map((s) => [+s.at.toFixed(3), s.local])).toEqual([
      [0.75, 1],
      [0.5, 0],
      [0.25, 1],
    ]);
  });
});

describe('{lap} in a label: how many times its cell has come round (#29)', () => {
  const { result, shifts } = compiled(`&bar meter("4/4") step=120bpm
&tune step=8n label="lap {lap}" 0 1 2 3 4 5 6 7
&flute s=sine loop=C4
&out [&tune * &flute]`);
  it('a cell of 8 steps reads lap 0 through its first 8 steps and lap 1 on the ninth', () => {
    const at = (step: number) =>
      labelText(
        result,
        'tune',
        lapsFilled(result, 'tune', result.cells.get('tune')!.label!, shifts, () => (step + 0.01) * 0.25),
        shifts,
      );
    expect(Array.from({ length: 9 }, (_, i) => at(i))).toEqual([...Array<string>(8).fill('lap 0'), 'lap 1']);
    expect(at(16)).toBe('lap 2');
  });
  it("another cell's, a meter's bars; as written where no clock steps the cell; the time read only where it is asked for", () => {
    const filled = (template: string) => lapsFilled(result, 'flute', template, shifts, () => 4.1);
    expect(filled('{&tune:lap} in bar {&bar:lap}')).toBe('2 in bar 2');
    expect(formatLabel(result, 'flute', filled('{lap}'), shifts)).toBe('{lap}');
    const unread = () => {
      throw new Error('read');
    };
    expect(lapsFilled(result, 'tune', '{steps}', shifts, unread)).toBe('{steps}');
  });
  it("a section's line counts from where it was switched on", () => {
    const s = compiled(source('restart').replace('0 1 2 3 4 5 6 7', '0 1'));
    expect([0.1, 0.6, 1.1, 2.6, 3.1].map((t) => lapAt(s.result, s.shifts, 'tune', t))).toEqual([0, 1, 2, 0, 1]);
  });
});
