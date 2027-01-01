/**
 * The cells cells' compile adds under no name a line declares, read as what the text writes, so the graph, the routing and
 * the words about a cell speak of the piece and not of its compile:
 *
 *  - a part of a cell read for its value (cells decision 151): `lpf=&k[>>1]` compiles to a sum named `k[>>]`, a gate's
 *    `level=&g` to `g+0`, `level=.2..0.6 * &g` to `0.2..0.6 * &g`. Each is read as the cells it reads (`writtenCells`);
 *  - a voice's processors (`through`, cells decision 148): each is some ten cells, its stand-ins, its own lines and what it
 *    plays out through. They are the voice's line (`chainsOf`): drawn as the voice, the cells the line names wired into it.
 *
 *  - a named sum of notes (cells decision 153), `&c [&shape + &roots]`: the line of its finest term, stepped as that term is.
 *    That step is written nowhere, so it is no wire; what the sum names is (`namedIn`), a named sum among it by its own name.
 *
 * Pure: no DOM.
 */
import type { CompileResult, ResolvedCell } from '@yggi/cells';
import { edgeId, cellId, isJunction, selects, stepEdgeId, writtenGraph } from '@yggi/cells/inspect';

/** A name no line can write, with what compile puts in it for a part of a cell: a turn or a pick, a range, a plain line as its values. */
const PART = /[[+]|\.\./;

/** One cell a read names, and how far it is turned there. */
interface Part {
  readonly cell: string;
  readonly shift: number;
}

/** What a cell compile made for a part of another reads, each cell once; null for a cell the text (or a fragment's) writes. */
export function partsOf(result: CompileResult, name: string): readonly Part[] | null {
  if (!PART.test(name)) return null;
  const sum = result.cells.get(name)?.sum;
  if (!sum) return null;
  const parts = new Map<string, Part>();
  for (const f of sum.terms.flatMap((t) => t.factors)) if (!parts.has(f.cell)) parts.set(f.cell, { cell: f.cell, shift: f.shift });
  return [...parts.values()];
}

/** Cells' names (a parameter's factors, a level's) as the text writes them: a part of a cell as the cell, each once. */
export const writtenCells = (result: CompileResult, names: readonly string[]): string[] => [...new Set(names.flatMap((n) => partsOf(result, n)?.map((p) => p.cell) ?? [n]))];

/** What a cell's line names to play: what it splices, or a sum of notes' line and what it adds to it, a named sum in it by its own name (`&d [&c + 12]` names `&c`). */
export function namedIn(c: ResolvedCell): string[] {
  const spliced = [...c.children.keys()];
  return c.plus ? [...new Set([...(c.lineOf ? [c.lineOf] : spliced), ...(c.valueReads ?? [])])] : spliced;
}

const chordMemo = new WeakMap<CompileResult, Map<string, boolean>>();

/** Is a cell a line of chords (`[0,2,4] &IV`, rests between them), or a sum of notes with one in it? */
function isChords(result: CompileResult, name: string, memo: Map<string, boolean>): boolean {
  const hit = memo.get(name);
  if (hit !== undefined) return hit;
  memo.set(name, false); // (a cell that splices itself is none)
  const c = result.cells.get(name);
  const steps = c?.units.map((u) => u.atom).filter((a) => a.kind !== 'rest') ?? [];
  const chord = steps.length > 0 && steps.every((a) => a.kind === 'chord' || (a.kind === 'ref' && isChords(result, a.name, memo)));
  const is = chord || !!c?.plus?.terms.some((t) => isChords(result, t.cell, memo));
  memo.set(name, is);
  return is;
}

/** A table that is a line of chords spliced by name (`&changes &I &IV`): what reads it reads what it plays (cells decision 152). Not a selector's: its parts. */
export function splicesChords(result: CompileResult, name: string): boolean {
  let memo = chordMemo.get(result);
  if (!memo) {
    chordMemo.set(result, (memo = new Map()));
    for (const c of result.cells.values()) if (c.over && selects(result, c.name)) memo.set(c.over, false);
  }
  return !!result.cells.get(name)?.units.some((u) => u.atom.kind === 'ref') && isChords(result, name, memo);
}

/** A cell's name in words: `&k`, `&k[>>]` for a part of it, a range as it is written, `&(…)` for one with no name. */
export function spokenName(name: string): string {
  if (name.startsWith('λ')) return '&(…)';
  return name.includes('..') ? name : `&${name.replace(/\+0$/, '')}`;
}

/** What a voice's line puts it through: the cells compile added for it, and what is written round them. */
export interface Chain {
  /** The cells the processors are made of, none of them on a line of the text. */
  readonly cells: ReadonlySet<string>;
  /** The cells the line gives its processors (`harmonizer(key=&key)`), in order. */
  readonly given: readonly string[];
  /** What plays the voice, as the text's products write it (`[&line * &pad]`). */
  readonly players: readonly string[];
}

const chainMemo = new WeakMap<CompileResult, ReadonlyMap<string, Chain>>();

/** Each voice (or instrument) whose line puts it through processors, by name; none for a piece that has no `through`. */
export function chainsOf(result: CompileResult): ReadonlyMap<string, Chain> {
  const hit = chainMemo.get(result);
  if (hit) return hit;
  const out = new Map<string, Chain>();
  chainMemo.set(result, out);
  const stages = (result.takes ?? []).filter((t) => t.through);
  if (!stages.length) return out;
  const given = new Set((result.takes ?? []).filter((t) => !t.through).flatMap((t) => t.gave.map((n) => n.slice(1))));
  // (compile names every cell it adds after the voice, `pad_harmonizer`, `pad_in`, on the voice's line: the longest cell's
  // name that starts a processor's is the voice, and what is so named there and no fragment of the piece's own gave, its)
  const names = [...result.cells.keys()].sort((a, b) => b.length - a.length);
  const lineOf = (n: string) => result.origins?.get(n)?.[0]?.line;
  const stageCells = new Set(stages.flatMap((t) => t.gave.map((n) => n.slice(1))));
  const byVoice = new Map<string, typeof stages>();
  for (const t of stages) {
    const head = t.names?.[0]?.slice(1) ?? '';
    const voice = names.find((n) => head.startsWith(`${n}_`) && !stageCells.has(n));
    if (voice) byVoice.set(voice, [...(byVoice.get(voice) ?? []), t]);
  }
  const written = writtenGraph(result).edges;
  for (const [voice, takes] of byVoice) {
    const line = takes[0]!.span.line;
    const cells = new Set([...result.cells.keys()].filter((n) => n.startsWith(`${voice}_`) && lineOf(n) === line && !given.has(n)));
    // (a digit of one of them, `bass_hits.hit`, cells decision 111: it has no line of its own)
    for (const n of result.cells.keys()) if (n.includes('.') && cells.has(n.slice(0, n.indexOf('.')))) cells.add(n);
    const reads = takes.flatMap((t) => Object.values(t.args ?? {}).flatMap((v) => [...v.matchAll(/&([A-Za-z_]\w*)/g)].map((m) => m[1]!)));
    const own = (n: string) => n === voice || cells.has(n) || !result.cells.has(n);
    const junctions = new Set(written.filter((e) => e.port === 'is' && e.target === cellId(voice) && !cells.has(mixOf(e.source))).map((e) => e.source));
    const players = written.filter((e) => junctions.has(e.target) && !isJunction(e.source)).map((e) => e.source.slice('cell:'.length));
    out.set(voice, { cells, given: [...new Set(reads)].filter((n) => !own(n)), players: [...new Set(players)].filter((n) => !own(n)) });
  }
  return out;
}

/** A junction's mix, by its id (`junction:out:0`). */
const mixOf = (junction: string) => junction.replace(/^junction:/, '').replace(/:\d+$/, '');

/** cells' written graph's shape, as far as this module draws it over. */
type Written = ReturnType<typeof writtenGraph>;

/**
 * cells' written graph with what compile added read as the text writes it: a part of a cell gone, its readers wired from
 * the cell itself; a voice's processors gone, the cells its line gives them wired into the voice.
 */
export function asWritten(result: CompileResult, graph: Written): Written {
  const chains = chainsOf(result);
  const parts = new Map(
    [...result.cells.keys()].flatMap((n) => {
      const p = partsOf(result, n);
      return p ? [[cellId(n), p] as const] : [];
    }),
  );
  const voiceOf = new Map(graph.nodes.flatMap((n) => (n.kind === 'junction' ? [[n.id, n.voice] as const] : [])));
  const inChain = new Set([...chains.values()].flatMap((c) => [...c.cells]));
  const goes = new Set(graph.nodes.filter((n) => (n.kind === 'junction' ? inChain.has(n.mix) : inChain.has(n.cell.name) || parts.has(n.id))).map((n) => n.id));
  const through = new Set(graph.through);
  const edges: Written['edges'][number][] = [];
  const ids = new Set(graph.edges.filter((e) => !goes.has(e.source) && !goes.has(e.target)).map((e) => e.id));
  const add = (e: Written['edges'][number]) => {
    if (ids.has(e.id)) return;
    ids.add(e.id);
    edges.push(e);
  };
  const stepOf = new Set([...result.cells.values()].flatMap((c) => (c.plus && c.step ? [stepEdgeId(cellId(c.name), cellId(c.step.driver))] : [])));
  for (const e of graph.edges) {
    if (stepOf.has(e.id)) continue;
    const read = parts.get(e.source);
    if (read && !goes.has(e.target)) {
      through.add(e.id);
      // (its own reads of the cell it is a part of)
      if (read.some((p) => cellId(p.cell) === e.target)) continue;
      for (const p of read) {
        const from = cellId(p.cell);
        const routes = e.routes && { routes: e.routes.map((any) => any.map((id) => (id.startsWith(`${e.source}->`) ? from + id.slice(e.source.length) : id))) };
        add({ ...e, id: edgeId(from, e.target), source: from, from, transforms: [p.shift ? [{ kind: 'delay', by: -p.shift, unit: 'step' }] : []], ...routes });
      }
    } else if (goes.has(e.source) || goes.has(e.target)) through.add(e.id);
    else {
      // (a product no output of cells' own names, a voice's put through processors or one in a mix only a tape or a compressor
      // reads: cells finds what plays it no route, so it goes by the voice's own)
      const junction = isJunction(e.target) ? voiceOf.get(e.target) : undefined;
      edges.push(junction && e.routes ? { ...e, routes: e.routes.map((any) => (any.length ? any : [edgeId(e.source, cellId(junction))])) } : e);
    }
  }
  for (const [voice, chain] of chains) {
    // (what plays it is drawn through its product's junction, as any product's pair)
    for (const name of chain.players) if (!ids.has(edgeId(cellId(name), cellId(voice)))) through.add(edgeId(cellId(name), cellId(voice)));
    for (const name of chain.given) {
      const [from, to] = [cellId(name), cellId(voice)];
      add({ id: edgeId(from, to), source: from, target: to, count: 1, transforms: [[]], port: 'through', band: 'cv', pointer: false, width: 1, from, to });
    }
  }
  return { ...graph, nodes: graph.nodes.filter((n) => !goes.has(n.id)), edges, through };
}
