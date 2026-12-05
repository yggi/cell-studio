/**
 * What a plugin's drawing is given: one plain value, a frozen copy: no handles on the program or the player. Everything
 * it may know about the cell, the piece's time and (for a day's law) the law, as data.
 */
import type { CompileResult } from '@yggi/cells';
import { lawAt, type ShowPlugin } from '@yggi/cells/inspect';
import { dayOf, type DayLaw } from '../layout/day';

export interface PluginView {
  readonly name: string;
  /** The cell's parameters as written (anchor=, …). */
  readonly params: Readonly<Record<string, number | string>>;
  readonly size: number;
  /** Ids for gradients and clips, unique to this drawing (the same cell can be drawn twice at once). */
  readonly uid: string;
  readonly tokens: Readonly<Record<string, string>>;
  /** Seconds: the piece's time while it plays, else where play will start. */
  readonly time: { readonly seconds: number; readonly playing: boolean };
  /**
   * The law that reads this cell through over= (`&cycle from five_to_twelve &day`): its day as data, read from its fills
   * (`layout/day.ts`); null if none does, or it has no day.
   */
  readonly law: DayLaw | null;
}

/** A value frozen all the way down (its arrays and objects: a drawing must not change what the next drawing reads). */
function deepFreeze<T>(v: T): T {
  if (typeof v === 'object' && v !== null && !Object.isFrozen(v)) {
    Object.freeze(v);
    for (const x of Object.values(v)) deepFreeze(x);
  }
  return v;
}

export function viewOf(program: CompileResult, plugin: ShowPlugin, name: string, uid: string, seconds: number, playing: boolean): PluginView {
  const cell = program.cells.get(name);
  // (the law that reads this clock, `lawAt` of cells' fills: its day, whose data this view carries)
  const day = dayOf(lawAt(program, name));
  // (a copy, frozen: a drawing reads the piece, it does not hold it)
  return Object.freeze({
    name,
    params: Object.freeze({ ...cell?.params }),
    size: plugin.size,
    uid,
    tokens: Object.freeze({ ...plugin.tokens }),
    time: Object.freeze({ seconds, playing }),
    law: day ? deepFreeze(day) : null,
  });
}
