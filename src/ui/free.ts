import type { FreeSpec } from '@yggi/cells';
import type { Control } from '@yggi/cells/edit';

/**
 * A free(…) value in words and as a control. What it sets, its words ("bpm", "tempo"), its scale and its steps are cells'
 * (`controlsOf`, @yggi/cells/edit, lifted from this file's copies, #747): `controlOf` finds a free()'s control. What is
 * left here is how a value is written.
 */
export const controlOf = (controls: readonly Control[], f: Pick<FreeSpec, 'span'>): Control | undefined =>
  controls.find((c) => c.spec === f) ?? controls.find((c) => c.spec.span.line === f.span.line && c.spec.span.col === f.span.col);

/** A number of it with its unit (wide ranges whole, narrow ones to two places): "90bpm", "0.25". */
export function freeAmount(f: FreeSpec, v: number = f.value): string {
  return `${+v.toFixed(f.hi - f.lo >= 20 ? 0 : 2)}${f.unit}`;
}

/** Its value now, short (beside its control's `key`, which already says bpm): a text, a named choice, or a number. */
export function freeValue(f: FreeSpec): string {
  if (f.key === 'text') return f.text ?? '';
  // (a braid: its steps, the first few)
  if (f.key === 'braid') return (f.braid ?? '').length > 18 ? `${(f.braid ?? '').slice(0, 17).trimEnd()}…` : (f.braid ?? '');
  if (f.labels) {
    const step = f.labels.length > 1 ? (f.hi - f.lo) / (f.labels.length - 1) : 1;
    return f.labels[Math.round((f.value - f.lo) / (step || 1))] ?? String(f.value);
  }
  return f.unit === 'bpm' ? freeAmount({ ...f, unit: '' }) : freeAmount(f);
}
