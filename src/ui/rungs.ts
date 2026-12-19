/**
 * What a live view gives up on cell-ui's ladder (its decision 004), beyond the interval the frame loop stretches: from
 * rung 2 (`RUNGS[2]`, "DPR 1 and fewer points") a canvas is drawn at one pixel a CSS pixel and a trace keeps every
 * other point; from rung 3 ("no bloom or glass") the scopes' glass goes. Each view reads the rung its frame callback is
 * handed, so a step down or up costs one redraw, not one a frame.
 */
import { RUNGS } from '@yggi/cell-ui/web';

/** The rung from which canvases draw at one pixel a CSS pixel and traces thin. */
export const FEWER = RUNGS.indexOf('DPR 1 and fewer points');
/** The rung from which the glass is gone. */
export const PLAIN = RUNGS.indexOf('no bloom or glass');

/** This screen's pixels a CSS pixel. */
export const DEVICE_DPR = typeof devicePixelRatio === 'number' ? devicePixelRatio : 1;

/** A canvas's pixels a CSS pixel on `rung`: `full` (the device's, or a view's own cap) until FEWER, then 1. */
export const dprAt = (rung: number, full = DEVICE_DPR): number => (rung >= FEWER ? Math.min(1, full) : full);

/** Every point of a trace until FEWER, then every other one (the last kept, so it still reaches the end). */
export function thinned<T>(points: T[], rung: number): T[] {
  if (rung < FEWER || points.length < 4) return points;
  return points.filter((_, i) => i % 2 === 0 || i === points.length - 1);
}

/** Whether glass is drawn on `rung`. */
export const glassAt = (rung: number): boolean => rung < PLAIN;
