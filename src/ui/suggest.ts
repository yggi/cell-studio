/**
 * Autocomplete for the braid editors: what the word being typed could become.
 * Pure, so it's tested on its own.
 */
import { ATTRIBUTES, CORE } from '@yggi/cells/inspect';

export interface Suggestion {
  /** What replaces the word. */
  readonly text: string;
  /** What the list shows. */
  readonly label: string;
  readonly kind: 'ref' | 'bracket' | 'rest' | 'function' | 'value' | 'fragment';
  /** What the list shows after it, faint: a fragment's facet and distance (#624). */
  readonly detail?: string;
}

const BRACKETS: readonly [string, string][] = [
  ['[<<]', 'one back'],
  ['[>>]', 'one forward'],
  ['[0]', 'first'],
  ['[-1]', 'last'],
  ['[1:]', 'all but first'],
  ['[:-1]', 'all but last'],
  ['[::-1]', 'backwards (retrograde)'],
];

/** Moves of a reference in a braid: by degrees of its table (relative), or by grid steps (absolute, $). */
const MOVES: readonly [string, string][] = [
  ['^1', 'a degree up its table (degree(&x, 1))'],
  ['^-1', 'a degree down'],
  ['^$7', '7 grid steps up: a fifth on the 12'],
  ['^$-12', '12 grid steps down: an octave on the 12'],
];

const FUNCTIONS: readonly [string, string][] = [
  ['scan(2 2 1 2 2 2 1)', 'scan(intervals) — the major scale (lap 12)'],
  ['scan(2 1 2 2 1 2 2)', 'scan — the minor (Aeolian) scale'],
  ['scan(3 3 2)', 'scan — the tresillo (lap 8)'],
  ['scan(27 23 26 24)', 'scan — a 4/4 bar, the first beat long'],
  ['scan(28 37 35)', 'scan — a waltz bar, beat 2 early'],
  ['sin(12, 0..1)', 'sin(n, lo..hi) — one cycle of a sine in n steps, from lo to hi (a waveform; a share reads 0..1)'],
  ['brown(64, .06, 0..1)', 'brown(n, step, lo..hi) — a walk of n values by steps of ±step (a share of the range), from the middle, back to it at the lap'],
  ['brown(64, .06, 0..1, .3)', 'brown(n, step, lo..hi, start) — the walk begun at start, and back to it at the lap'],
  ['degree(&x, 1)', 'degree(&x, n) — &x moved n steps up its table (a degree up the scale)'],
  ['inverse(&x)', 'inverse(&x) — &x mirrored within its table (inversion in the scale)'],
];

/**
 * Suggestions for `word` (the token being typed). `functions`: also offer
 * generators (only for a whole braid).
 */
export function suggest(word: string, names: readonly string[], functions = false): Suggestion[] {
  const w = word.trim();
  const out: Suggestion[] = [];
  // &name[ → bracket forms for that cell
  const br = /^&([A-Za-z_][A-Za-z0-9_]*)\[([^\]]*)$/.exec(w);
  if (br && names.includes(br[1]!)) {
    for (const [b, what] of BRACKETS) if (b.startsWith(`[${br[2]}`)) out.push({ text: `&${br[1]}${b}`, label: `&${br[1]}${b} — ${what}`, kind: 'bracket' });
    return out;
  }
  // &name^ → its moves, by degrees or grid steps
  const mv = /^&([A-Za-z_][A-Za-z0-9_]*)(\^\$?-?[0-9]*)$/.exec(w);
  if (mv && names.includes(mv[1]!)) {
    for (const [m, what] of MOVES) if (m.startsWith(mv[2]!)) out.push({ text: `&${mv[1]}${m}`, label: `&${mv[1]}${m} — ${what}`, kind: 'bracket' });
    return out;
  }
  // cells by name (with or without the &)
  const q = w.replace(/^&/, '').toLowerCase();
  if (w === '' || /^&?[A-Za-z_][A-Za-z0-9_]*$/.test(w) || w === '&') {
    const hits = names.filter((n) => n.toLowerCase().includes(q));
    hits.sort((a, b) => Number(!a.toLowerCase().startsWith(q)) - Number(!b.toLowerCase().startsWith(q)));
    for (const n of hits.slice(0, 8)) out.push({ text: `&${n}`, label: `&${n}`, kind: 'ref' });
    // (the name in full: how it moves, too)
    const exact = names.find((n) => n === w.slice(1));
    if (w.startsWith('&') && exact)
      for (const [m, what] of MOVES.filter((x) => x[0] === '^1' || x[0] === '^$7')) out.push({ text: `&${exact}${m}`, label: `&${exact}${m} — ${what}`, kind: 'bracket' });
    if (functions) for (const [f, what] of FUNCTIONS) if (f.startsWith(q)) out.push({ text: f, label: what, kind: 'function' });
  }
  if (w === '' || w === '~') out.push({ text: '~', label: '~ rest', kind: 'rest' });
  return out;
}

/** The word at the end of a line being typed (the one to complete). */
export function lastWord(line: string): { before: string; word: string } {
  // a word can hold brackets: &m[<<], [0, 4, 7]
  let depth = 0;
  for (let i = line.length - 1; i >= 0; i--) {
    const c = line[i]!;
    if (c === ']' || c === ')') depth++;
    else if (c === '[' || c === '(') depth = Math.max(0, depth - 1);
    else if (/\s/.test(c) && depth === 0) return { before: line.slice(0, i + 1), word: line.slice(i + 1) };
  }
  return { before: '', word: line };
}

/** A number token: value, accidentals, modifiers (`6#@2` → 6, '#', '@2'); null for anything else. */
export function numberToken(t: string): { value: number; acc: string; mods: string } | null {
  const m = /^(-?(?:\d+(?:\.\d+)?|\.\d+))([#b]*)((?:[!*@]\d+)*)$/.exec(t.trim());
  return m ? { value: parseFloat(m[1]!), acc: m[2]!, mods: m[3]! } : null;
}

/** Move a number token by `by` (a step, or an octave = the length of its table), keeping accidentals and modifiers. */
export function nudge(t: string, by: number): string {
  const n = numberToken(t);
  if (!n) return t;
  return `${+(n.value + by).toFixed(6)}${n.acc}${n.mods}`;
}

/** The parameters a cell can have, in the order the editor offers them, with what each means. */
export const PARAM_KEYS: readonly [string, string][] = Object.entries(CORE).map(([k, a]) => [k, a.help]);

/**
 * The settings offered for a template copy's head on its `from` line (#725): what the piece overrides on this use, the
 * keys the examples write on a head (label, tags, swing, loop) and the two a meter's or a line's head reads (show, legato).
 * `off` is the sheet's toggle, not a row.
 */
export const HEAD_KEYS: readonly [string, string][] = (['label', 'tags', 'show', 'swing', 'legato', 'loop'] as const).map((k) => [k, ATTRIBUTES[k]?.help ?? '']);

/**
 * Suggestions for a parameter's value, by key: cells and scales for over=;
 * cells, cycles, rates and notes for step= / loop=; maps; sound sources.
 */
export function suggestValue(key: string, text: string, names: readonly string[], sources: readonly string[]): Suggestion[] {
  const w = text.trim();
  const q = w.toLowerCase();
  const pick = (items: [string, string][], kind: Suggestion['kind'] = 'value') =>
    items
      .filter(([t]) => t.toLowerCase().startsWith(q) || (t.toLowerCase().includes(q) && q.length > 1))
      .slice(0, 10)
      .map(([t, l]) => ({ text: t, label: l, kind }));
  if (/^&[A-Za-z_][A-Za-z0-9_]*\[/.test(w)) return suggest(w, names).filter((s) => !/\[(-?\d|:|-1)/.test(s.text) || key !== 'over');
  const refs = (prefix = '') => names.map((n): [string, string] => [`${prefix}&${n}`, `${prefix}&${n}`]);
  switch (key) {
    case 'over':
      return [
        ...pick(refs(), 'ref'),
        ...pick([
          ['scale(0,5)', 'scale(0,5) — C major'],
          ['scale(0,2)', 'scale(0,2) — C minor (Aeolian)'],
          ['scale(2,3)', 'scale(2,3) — D Dorian'],
          ['scale(7,5)', 'scale(7,5) — G major'],
        ]),
      ];
    case 'step':
    case 'loop':
      return [
        ...pick(refs(), 'ref'),
        ...pick(
          names.map((n): [string, string] => [`cycle(&${n})`, `cycle(&${n}) — once per cycle of &${n}`]),
          'function',
        ),
        ...pick([
          ['96bpm', '96bpm — a rate, beats per minute'],
          ['1', '1 — per second'],
          ['C4', 'C4 — a note (for a voice: its pitch 0)'],
          ['A4', 'A4 — 440 Hz'],
          ['C2', 'C2 — a bass note'],
          ['SAMPLE_RATE', 'SAMPLE_RATE — the sound card'],
        ]),
      ];
    case 'map':
      return [
        ...pick([
          ['amp', 'amp — a volume (in a mix it multiplies; a voice’s waveform), held'],
          ['adsr', 'adsr — an envelope: attack decay sustain release (seconds), for each note'],
          ['edo(12)', 'edo(n) — this cell is a grid: n equal steps per octave'],
          ['ed(9, 3/2)', 'ed(n, r) — a grid of n equal steps to a ratio: ed(9, 3/2) nine to the fifth (Carlos’ alpha)'],
          ['ed(25, 5)', 'ed(n, r) — 25 equal steps to 5:1 (Stockhausen’s Studie II)'],
          ['sample', 'sample — this cell is the sound card'],
          ['midi', 'midi — a MIDI card: its entries are channels 1, 2, 3 …'],
          ['midi(10)', 'midi(c) — a MIDI card on one channel (midi(10, 2): on output slot 2)'],
        ]),
        ...pick(refs(), 'ref'),
      ];
    case 'env':
      return [
        ...pick(
          [
            ['&(map=adsr .01 .3 .5 .4)', 'an envelope: attack decay sustain release (seconds)'],
            ['&(map=adsr 0 .2 0 .05)', 'a pluck: no sustain'],
            ['&(map=adsr .3 .2 .8 1)', 'a pad: slow in, long release'],
          ],
          'function',
        ),
        ...pick(refs(), 'ref'),
      ];
    case 'pitch':
      return [...pick([['&(ramp loop=5 0 .15 0 -.15 0)', 'a vibrato: ±0.15 semitones, 5 a second, gliding']], 'function'), ...pick(refs(), 'ref')];
    case 's':
      return pick(sources.map((src): [string, string] => [src, src]));
    default:
      return [];
  }
}
