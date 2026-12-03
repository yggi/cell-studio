import type { CompileResult } from '@yggi/cells';
import { attrValue, splitComment } from '@yggi/cells/edit';

/**
 * A meter's swing as the details set it (#701, `docs/notes/701-meter-wheel.md`): the attribute's text, `swing=8n:2/3` or
 * `swing=8n:.6,16n:.5`, read as levels with their shares, and written back with one share moved. Pure: the sheet's
 * `SwingShare` is the control. A share that is a cell's (`swing=8n:&lean`) or free (`8n:free(2/3, 1/2..3/4)`) isn't a
 * number here: the cell's own control (its sheet, the slider of a free value) moves it, not a rewrite of this line.
 */

/** The range the details' slider goes over: straight (1/2) to a hard swing (3/4, the examples' bound). */
export const SHARE_RANGE = { lo: 1 / 2, hi: 3 / 4, step: 0.005 } as const;
/** The shares the slider holds to when it is let go near them: straight, and the triplet. */
export const DETENTS = [1 / 2, 2 / 3] as const;
/** How near (a share's own units) a release is to a detent that holds it: a hair under one slider step and a half. */
const NEAR = 0.0075;

export interface SwingLevel {
  /** The note value it leans: `8n`, `16n`, `8t`. */
  readonly level: string;
  /** The share as a number, where it is written as one (`2/3`, `.6`); null: a cell's or a free value, written as `text`. */
  readonly share: number | null;
  /** The share as written. */
  readonly text: string;
  /** The cell that gives the share, where it is `&name`. */
  readonly cell: string | null;
}

/** Split at the commas outside parentheses: `8n:free(.6, .5..1),16n:.5` is two levels. */
function topLevel(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let from = 0;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) {
      out.push(text.slice(from, i));
      from = i + 1;
    }
  }
  out.push(text.slice(from));
  return out.map((s) => s.trim()).filter(Boolean);
}

/** A written share as a number: `2/3`, `.6`, `0.62`; null for anything else. */
function numberOf(text: string): number | null {
  const frac = /^(\d+(?:\.\d+)?)\/(\d+(?:\.\d+)?)$/.exec(text);
  if (frac) return +frac[2]! > 0 ? +frac[1]! / +frac[2]! : null;
  return /^\d*\.?\d+$/.test(text) ? +text : null;
}

/** The levels a `swing=` value leans, each with its share; null where it isn't `level:share` pairs (a bare `swing=.6`, a cell). */
export function swingLevels(value: string | undefined): SwingLevel[] | null {
  if (!value) return null;
  const levels: SwingLevel[] = [];
  for (const part of topLevel(value)) {
    const at = part.indexOf(':');
    if (at < 1) return null;
    const level = part.slice(0, at).trim();
    const text = part.slice(at + 1).trim();
    if (!/^\d+[nt]$/.test(level) || !text) return null;
    const cell = /^&([\w.-]+)$/.exec(text)?.[1] ?? null;
    levels.push({ level, share: numberOf(text), text, cell });
  }
  return levels;
}

/** A share as it is written: the straight, the triplet and the hard swing by name, the rest to two places without a leading zero (`.62`). */
export function shareText(share: number): string {
  if (Math.abs(share - 1 / 2) < 1e-9) return '1/2';
  if (Math.abs(share - 2 / 3) < 0.0035) return '2/3';
  if (Math.abs(share - 3 / 4) < 1e-9) return '3/4';
  return String(+share.toFixed(2)).replace(/^0(?=\.)/, '');
}

/** The share a release at `share` lands on: the detent it is near, else itself, kept in the slider's range. */
export function settle(share: number): number {
  const kept = Math.min(SHARE_RANGE.hi, Math.max(SHARE_RANGE.lo, share));
  return DETENTS.find((d) => Math.abs(d - kept) <= NEAR) ?? kept;
}

/** The `swing=` value with level `i`'s share set to `share`, the other levels as written. */
export function withShare(levels: readonly SwingLevel[], i: number, share: number): string {
  return levels.map((l, k) => `${l.level}:${k === i ? shareText(share) : l.text}`).join(',');
}

/**
 * The `swing=` value as it is written on the line of meter `name`: its own line, or the `from` line that gives it
 * (`&bar swing=8n:2/3 from bar &tempo`, which `attrsOf` doesn't read: decision 065, a from line declares none of the text's own);
 * undefined where there is none, or the cell isn't there.
 */
export function writtenSwing(result: CompileResult, source: string, name: string): string | undefined {
  const take = result.takes?.find((t) => t.gave.some((n) => n.replace(/^&/, '') === name));
  const line = take?.span.line ?? result.cells.get(name)?.span.line;
  if (line === undefined) return undefined;
  const text = source.split('\n')[line - 1];
  return text === undefined ? undefined : attrValue(splitComment(text)[0], 'swing')?.base;
}
