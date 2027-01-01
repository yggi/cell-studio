/**
 * A cell's own time: how many of its steps it has taken at a moment. On its clock from the start of the piece, or, stepped
 * by a section a selector switches, from where the switch put it (`restart=`, cells decision 032; cells' `sectionTime`,
 * which its notes, levels and harmonies are read in): from its top, where it stopped, or as if never switched. Switched
 * off, it stands still. Every playhead and `{lap}` read it here, so the pictures are where the sound is (#29).
 */
import type { CompileResult, Shifts } from '@yggi/cells';
// eslint-disable-next-line no-restricted-imports -- `/inspect` exports it from cells' next release: this moves there with the pin (#29)
import { sectionTime } from '@yggi/cells/engine/sectiontime';
import { clocking, lapOf } from '@yggi/cells/inspect';

export { sectionTime };

const EPS = 1e-9;

/** The steps a cell has taken of its own at `seconds` (fractional); null for a cell no clock steps. `clk`: its clocking then. */
export function ownStep(result: CompileResult, statics: Shifts, clk: ReturnType<typeof clocking>, name: string, seconds: number): number | null {
  const c = result.cells.get(name);
  if (!c?.clock) return null;
  const section = sectionTime(result, statics, name, Math.max(0, seconds));
  return (section ? clk.map(c.clock).stepAt(section.at) - section.base : clk.stepOf(c.clock)) * c.rate;
}

/** How many times a cell has come round at `seconds`, from 0, as cells' digit `&line.lap` counts; null for a cell no clock steps. */
export function lapAt(result: CompileResult, statics: Shifts, name: string, seconds: number): number | null {
  const step = ownStep(result, statics, clocking(result, statics, seconds), name, seconds);
  return step === null ? null : Math.max(0, Math.floor(step / lapOf(result, name) + EPS));
}
