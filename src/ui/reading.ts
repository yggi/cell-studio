/**
 * A line's reading (cells #1027's (a)): its steps are events, a held signal (`hold`) or a ramped one (`ramp`). Its
 * clock is a separate setting (step= or loop=, `setTiming`): since cells v0.35.0 loop= is a rate and holds nothing.
 */
import { setReading } from '@yggi/cells/edit';
import type { Kind } from '../layout/show';

export type LineReading = 'events' | 'hold' | 'ramp';

/** The readings, in the order the panel offers them, with what each does. */
export const READINGS: readonly (readonly [LineReading, string, string])[] = [
  ['events', 'Events', 'its steps start notes'],
  ['hold', 'Held', 'a held signal: its values bend what reads it and start no notes'],
  ['ramp', 'Ramped', 'a ramped signal: it glides from each value to the next'],
];

/** How a line reads, from its braid's words as written (`declWords(…).braid`): `hold` or `ramp` among them, else events. */
export function lineReading(braid: readonly string[]): LineReading {
  return braid.includes('hold') ? 'hold' : braid.includes('ramp') ? 'ramp' : 'events';
}

/** The kinds of cell whose reading the panel offers: lines (a voice, a mix, a meter, a table … read theirs otherwise). */
const LINES: ReadonlySet<Kind> = new Set(['braid', 'lfo', 'volume']);

/** Whether the panel offers a reading for this cell: a line, or a cell already written hold or ramp (to take it off). */
export function offersReading(kind: Kind, reading: LineReading): boolean {
  return LINES.has(kind) || reading !== 'events';
}

/** &name read this way: `hold` or `ramp` written after its name, or neither. */
export function withReading(source: string, name: string, reading: LineReading): string {
  return setReading(source, name, reading === 'events' ? null : reading);
}
