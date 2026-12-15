import { describe, expect, it } from 'vitest';
import { eventsBetween, planOf } from '@yggi/cells';
import { declWords } from '@yggi/cells/edit';
import { lineReading, withReading } from './reading';

const bar = '&bar meter("4/4") step=120bpm';
const lineOf = (source: string, name: string) => source.split('\n').find((l) => l.startsWith(`&${name} `));
const reading = (source: string, name: string) => lineReading(declWords(source, name)?.braid ?? []);
// two seconds: a bar at 120 bpm
const events = (source: string) => eventsBetween(planOf(source), 0, 2, true);

describe("a line's reading", () => {
  // the line alone into a voice: bare, its steps start notes; held, it starts none
  const alone = [bar, '&lift loop=60bpm 0 5', '&v s=tri loop=C3', '&out map=sample [&lift * &v]'].join('\n');
  // the same line as a filter's sweep on a voice that a melody plays
  const sweep = [bar, '&mel step=4n 0 2 4 7', '&cut loop=60bpm 400 3200', '&v s=tri loop=C3 lpf=&cut', '&out map=sample [&mel * &v]'].join('\n');

  it('switching to hold writes hold after its name, and back takes it off', () => {
    const held = withReading(alone, 'lift', 'hold');
    expect(lineOf(held, 'lift')).toBe('&lift hold loop=60bpm 0 5');
    expect(reading(held, 'lift')).toBe('hold');
    expect(withReading(held, 'lift', 'events')).toBe(alone);
    expect(reading(alone, 'lift')).toBe('events');
  });

  it('held, the line starts no notes', () => {
    expect(events(alone).filter((e) => e.output?.startsWith('v:lift'))).toHaveLength(4);
    expect(events(withReading(alone, 'lift', 'hold'))).toHaveLength(0);
  });

  it('held, what it modulates is unchanged', () => {
    const before = events(sweep);
    expect(before).toHaveLength(4);
    expect(events(withReading(sweep, 'cut', 'hold'))).toEqual(before);
  });

  it('ramp replaces hold: one slot', () => {
    const ramped = withReading(withReading(alone, 'lift', 'hold'), 'lift', 'ramp');
    expect(lineOf(ramped, 'lift')).toBe('&lift ramp loop=60bpm 0 5');
    expect(reading(ramped, 'lift')).toBe('ramp');
    expect(withReading(ramped, 'lift', 'events')).toBe(alone);
  });
});
