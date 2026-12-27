/**
 * A meter's own cells as bulbs on its wheel (#597, #701 item 3; decision 021's rule, `docs/notes/701-bulbs.md`): the text cell a
 * `from bar` gives it (`&bar_meter "4/4"`, read by `meter(…)`), and the cell its `swing=` or `bend=` alone reads (`&swing`,
 * `&lean`). Each is a bulb sitting where its value is on the wheel, past the rim, a stalk to it: the swing at the first pair's split,
 * the text at the bar's start, any other at the lower left. Pure: `MeterWheel` draws what is placed here; `subwheels.ts` decides which
 * cells are bulbs and asks here for the room.
 */
import type { CompileResult } from '@yggi/cells';
import { writtenCells } from './made';
import { leansOf } from './meters';
import { meterWheel } from './meterwheel';

/** The wheel's size the placement is written at (px); a bulb scales with the wheel. */
export const METER_SIZE = 148;
/** The ports of a meter a cell can be a bulb through: its text (`meter(&x)`), its swing and its bend. */
export const METER_PORTS: ReadonlySet<string> = new Set(['braid', 'swing', 'bend']);

export interface MeterBulb {
  readonly name: string;
  /** The share cell of a swing (a disc with its pair), the meter's text (a chip), or any other cell (a named disc). */
  readonly kind: 'share' | 'text' | 'plain';
  /** Its text (a share as 0.67, the meter as written); '' for a plain one. */
  readonly text: string;
  /** Where its stalk meets the rim (turns from the top), and how far past it the bulb's hub is (px at 148). */
  readonly turn: number;
  readonly dist: number;
  /** A disc's radius, a chip's half height (px at 148). */
  readonly r: number;
  /** A share, 0..1 (a swing's). */
  readonly share?: number;
}

/** Past the rim: the hub's distance (24), the disc's radius (11), its name (6). */
const BULB_DIST = 24;
export const BULB_R = 11;
const NAME = 6;
/** Where the other bulbs sit, in turn: the lower left and right, clear of the name plate under the wheel (then the sides). */
const PLAIN = [0.64, 0.36, 0.72, 0.28];

/** The ports a cell feeds a meter through (cells' written graph draws the same wires): its swing's cells, its bend's, else its text. */
function portsOf(result: CompileResult, meter: string, name: string): ReadonlySet<string> {
  const c = result.cells.get(meter);
  const ports = new Set<string>();
  if (name === c?.swingFrom || writtenCells(result, c?.swingMoves?.factors ?? []).includes(name)) ports.add('swing');
  if (name === c?.bend?.tableCell || writtenCells(result, c?.bend?.depth?.factors ?? []).includes(name)) ports.add('bend');
  return ports.size ? ports : new Set(['braid']);
}

/** The meter's bulbs, from the cells drawn as bulbs on it (`names`), each by the port it feeds, placed on the wheel at 148 px. */
export function meterBulbs(result: CompileResult, meter: string, names: readonly string[]): MeterBulb[] {
  const wheel = meterWheel(result, meter);
  const swing = leansOf(result.cells.get(meter)?.meter)[0];
  if (!wheel) return [];
  const through = (name: string) => portsOf(result, meter, name);
  const plain = names.filter((n) => !through(n).has('braid') && !through(n).has('swing'));
  return names.map((name): MeterBulb => {
    const ports = through(name);
    if (ports.has('braid')) return { name, kind: 'text', text: String(result.cells.get(name)?.text ?? ''), turn: 0.955, dist: BULB_DIST, r: 7 };
    if (ports.has('swing') && swing && wheel.swing)
      return { name, kind: 'share', text: swing.share.toFixed(2), turn: wheel.swing.pairs[0]?.split ?? 0.17, dist: BULB_DIST, r: BULB_R, share: swing.share };
    const i = plain.indexOf(name);
    return { name, kind: 'plain', text: '', turn: PLAIN[i % PLAIN.length]!, dist: BULB_DIST, r: BULB_R };
  });
}

/** The room a meter's bulbs take round its wheel at `size` px, and below it (where its name goes); null: no bulbs. */
export function meterReach(bulbs: readonly MeterBulb[], size: number): { room: number; below: number } | null {
  if (!bulbs.length) return null;
  const k = size / METER_SIZE;
  const past = (b: MeterBulb) => (b.dist + b.r + (b.kind === 'text' ? NAME : NAME)) * k;
  const room = Math.max(...bulbs.map(past));
  // (a bulb's lowest point past the wheel's lower edge: its hub, its disc, its name)
  const below = Math.max(0, ...bulbs.map((b) => (-(METER_SIZE / 2 + b.dist) * Math.cos(2 * Math.PI * b.turn) + b.r + NAME - METER_SIZE / 2) * k));
  return { room, below };
}
