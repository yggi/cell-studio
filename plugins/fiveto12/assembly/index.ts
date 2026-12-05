// Lifted from yggi/cells src/engine/fiveto12.ts @ 12e3d0b7 (v0.33.0): the "5 to 12" law, ported to AssemblyScript
// (yggi/cells#691 rung 4, #736). It answers its fills exactly as the built-in does, lap by lap: integers only, so WASM's
// arithmetic and JavaScript's agree (a level's two decimals are written from hundredths, not rounded from a double).
//
// The boundary (cells decision 085 §6): no imports; exports `memory`, `alloc(len)` and
// `fill(index, lap, args, argsLen) → i64`, the answer's UTF-8 bytes as pointer (high 32 bits) and length (low 32 bits,
// signed: negative, a refusal, its reason at the pointer). The fills are numbered in the manifest's order:
// 0 mode, 1 tonic, 2 notes, 3 level, 4 space, 5 block. It takes no arguments.

const BAR: i32 = 12;
const KEY: i32 = BAR * 70; // 840
const BLOCK: i32 = KEY * 12; // 10 080
const DAY: i32 = BLOCK * 12; // 120 960

const MODE_NAMES: string[] = ['Ionian', 'Dorian', 'Phrygian', 'Lydian', 'Mixolydian', 'Aeolian', 'Locrian'];
const MODE_WORDS: string[] = ['ionian', 'dorian', 'phrygian', 'lydian', 'mixolydian', 'aeolian', 'locrian'];
const STEPS: i32[] = [2, 2, 1, 2, 2, 2, 1];
const DAY_MODES: i32[] = [0, 4, 1, 5, 2, 6, 2, 5, 1, 4, 0, 3];
const BLOCK_NAMES: string[] = [
  'the false zenith',
  'the first shadow',
  'twilight',
  'evening',
  'late night',
  'the nadir',
  'the spark',
  'deep morning',
  'dawn',
  'morning',
  'mid-morning',
  'the earned zenith',
];
const TONIC_NAMES: string[] = ['C', 'C#', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const PLACES: string[] = ['0', '1/6', '1/3', '1/2', '2/3', '5/6', '1'];

function mod(a: i32, n: i32): i32 {
  return ((a % n) + n) % n;
}

/** Where a step of the day is. */
class Place {
  block: i32 = 0;
  key: i32 = 0;
  bar: i32 = 0;
  mode: i32 = 0;
  tonic: i32 = 0;
}

function tonicOf(block: i32, key: i32): i32 {
  return mod((block < 6 ? 7 : 5) * key, 12);
}

function place(step: i32): Place {
  const d = mod(step, DAY);
  const p = new Place();
  p.block = d / BLOCK;
  p.key = (d % BLOCK) / KEY;
  p.bar = (d % KEY) / BAR;
  p.mode = DAY_MODES[p.block];
  p.tonic = tonicOf(p.block, p.key);
  return p;
}

function modeSemis(mode: i32): i32[] {
  const s: i32[] = [0];
  for (let i = 0; i < 6; i++) s.push(s[i] + STEPS[(i + mode) % 7]);
  return s;
}

function rowOf(block: i32, key: i32): i32[] {
  const base: i32[] = [0, 4, 1, 5, 2, 6, 3];
  const mode = DAY_MODES[block];
  const row: i32[] = [];
  for (let i = 0; i < 7; i++) row.push(mod(base[(i + key) % 7] + mode, 7));
  return row;
}

class Onset {
  at: i32 = 0;
  dur: i32 = 0;
  degree: i32 = 0;
  density: i32 = 0;
  dynamic: i32 = 0;
  space: i32 = 0;
}

function sortInts(a: i32[]): void {
  for (let i = 1; i < a.length; i++)
    for (let j = i; j > 0 && a[j - 1] > a[j]; j--) {
      const t = a[j];
      a[j] = a[j - 1];
      a[j - 1] = t;
    }
}

/** A bar of the first half, by the law (bar 0 … 34 of a key). */
function stated(row: i32[], mode: i32, bar: i32): Onset[] {
  const phrase = bar / 7;
  const r = bar % 7;
  const R: i32[] = [];
  for (let i = 0; i < 7; i++) R.push(row[(i + r) % 7]);
  let bell = modeSemis(mode);
  if (phrase == 1) {
    const turned: i32[] = [];
    for (let j = 0; j < 7; j++) turned.push(mod(bell[(j + r) % 7] - bell[r], 12));
    sortInts(turned);
    bell = turned;
  }
  const onsets: Onset[] = [];
  for (let j = 0; j < 7; j++) {
    let degree = R[j];
    let density = R[(j + 2) % 7] + 1;
    let dynamic = R[(j + 4) % 7];
    let space = R[(j + 6) % 7];
    if (phrase == 0) degree = mod(degree + r + 1, 7);
    if (phrase == 2) density = 8 - density;
    if (phrase == 3) dynamic = R[(6 - j + 4) % 7];
    if (phrase == 4) space = mod(space * 5, 7);
    const o = new Onset();
    o.at = bell[j];
    o.dur = (j < 6 ? bell[j + 1] : BAR) - o.at;
    o.degree = degree;
    o.density = density;
    o.dynamic = dynamic;
    o.space = space;
    onsets.push(o);
  }
  return onsets;
}

/** A bar of a key (0 … 69): the first half as stated; the second, the first's retrograde-inversion. */
function barOf(block: i32, key: i32, bar: i32): Onset[] {
  const row = rowOf(block, key);
  const mode = DAY_MODES[block];
  if (bar < 35) return stated(row, mode, bar);
  const src = stated(row, mode, 69 - bar);
  // (backwards in time: the last onset first, its start where the first ended, so in order already)
  const out: Onset[] = [];
  for (let i = src.length - 1; i >= 0; i--) {
    const o = new Onset();
    o.at = BAR - (src[i].at + src[i].dur);
    o.dur = src[i].dur;
    o.degree = mod(-src[i].degree, 7);
    o.density = src[i].density;
    o.dynamic = src[i].dynamic;
    o.space = src[i].space;
    out.push(o);
  }
  return out;
}

function held(token: string, dur: i32): string {
  return dur > 1 ? token + '@' + dur.toString() : token;
}

/** A level from its dynamic, ppp .18 … fff .84, as the built-in writes it: two decimals, a trailing 0 dropped. */
function level(dynamic: i32): string {
  const h = 18 + dynamic * 11;
  return h % 10 == 0 ? '0.' + (h / 10).toString() : '0.' + h.toString();
}

function notes(o: Onset): string {
  if (o.density <= 1) return o.degree.toString();
  let s = '[';
  for (let v = 0; v < o.density; v++) s += (v > 0 ? ', ' : '') + (o.degree + 2 * v).toString();
  return s + ']';
}

function barText(lap: i32, which: i32): string {
  const p = place(lap * BAR);
  const bar = barOf(p.block, p.key, p.bar);
  let s = '';
  for (let i = 0; i < bar.length; i++) {
    const o = bar[i];
    const token = which == 2 ? notes(o) : which == 3 ? level(o.dynamic) : PLACES[o.space];
    s += (i > 0 ? ' ' : '') + held(token, o.dur);
  }
  return s;
}

function answer(index: i32, lap: i32): string | null {
  if (index == 0) return MODE_WORDS[place(lap * KEY).mode];
  if (index == 1) return TONIC_NAMES[place(lap * KEY).tonic];
  if (index == 2 || index == 3 || index == 4) return barText(lap, index);
  if (index == 5) {
    const b = mod(lap, 12);
    return MODE_NAMES[DAY_MODES[b]] + ' · ' + BLOCK_NAMES[b];
  }
  return null;
}

/** The last answer's bytes, held until the next call so the host can read them. */
let last: ArrayBuffer = new ArrayBuffer(0);

export function alloc(len: i32): i32 {
  last = new ArrayBuffer(len);
  return changetype<i32>(last);
}

export function fill(index: i32, lap: f64, _args: i32, _argsLen: i32): i64 {
  const text = answer(index, <i32>lap);
  const refused = text === null;
  last = String.UTF8.encode(refused ? 'fiveto12 has no fill ' + index.toString() : text!);
  const len: i64 = <i64>last.byteLength;
  return ((<i64>changetype<u32>(last)) << 32) | ((refused ? -len : len) & 0xffffffff);
}
