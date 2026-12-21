import {
  cellsFromMidi,
  codeShifts,
  type CompileResult,
  type FreeSpec,
  isPieceFile,
  type Layout,
  lockfileOf,
  type PieceFile,
  type PieceFrontmatter,
  readPiece,
  type Take,
  withLockfile,
  writePiece,
} from '@yggi/cells';
import { addCell, controlsOf, freeIndex, freeList, offProblem, setFree, setOff, setShift, withHeld } from '@yggi/cells/edit';
import { mainTempo, pieceStats, sections } from '@yggi/cells/inspect';
import { isMidiText, parseMidiText } from '@yggi/cells/midi';
import { auditionOf, compilePiece, documentParts, migrated, ownLine } from '../../compile';
import { linksOf } from '../../references';
import { mine } from '../../mine.svelte';
import { exportable } from '../../extraction';
import { buildGraph } from '../../layout/drawn';
import { showProblems } from '../../layout/show';
import { routing } from '../../layout/routing';
import { pieceFile, titleOf } from '../../library';
import type { PieceSource } from '../../audio/engine';

/**
 * The open piece: its code — the single source of truth, and this the only place that writes it —
 * what it compiles to, and the free() values moved by hand. Every edit (a wheel turned, a cell
 * switched off, added, renamed, a value kept) is a rewrite of the code through engine/edit.ts.
 *
 * The code can be a MIDI file's text (engine/miditext.ts, decision 025): then it plays as it is, its notes written out
 * as cells behind the scenes (`cells`, engine/midiimport.ts) and compiled; what the graph would edit isn't written
 * (there are no cells in the text to rewrite) until it is converted (`studio.convert`).
 *
 * A piece opened from a piece file (an example, a piece saved as one: decision 047) keeps the file's frontmatter (its
 * title, tags and tier, any other key) and its prose beside the code: the code is the join of the file's cells blocks
 * (literate cells, cells decision 051), and `file` the file again with the code as it stands, each line back in the
 * block it came from and the prose between them as it was. The editor shows the code, the join, not the file.
 *
 * Its `from` lines (cells decision 065) compile through the app's library (`compilePiece`), with the hashes its
 * file's lockfile recorded; the file records what a `use` with no entry yet resolved to (`recorded`). A cell a `use`
 * gave is read only: an edit of it (turned, switched off) first writes its line into the code, under the `from` line,
 * which stops asking for it (`ownLine`, cells' `takeIn`): the line is the piece's own from then on (#480, #610).
 */
export class Piece {
  #code = $state('');
  /** Its file's frontmatter, or null for a bare text (a piece saved the old way, a MIDI file's text). */
  frontmatter = $state.raw<PieceFrontmatter | null>(null);
  /** Its file's prose, after the last cells block. */
  #prose = '';
  /** Its file's blocks and the prose between them, as read (a file that was read; none for a bare text or a file made new). */
  #layout: Layout | undefined = undefined;
  /** Its file had no frontmatter, only cells blocks among prose (cells #212): written back without one while it has none. */
  #bare: true | undefined = undefined;
  /**
   * Read only: the code is a Jambot session host's section, shown as the host sent it (#478, `follow`), or a seed
   * fragment opened (`openFragment`, #623): every edit is refused (the editor, the graph, held values, Shorten) until
   * the piece is let go (`open`, or the session ends).
   */
  readOnly = $state(false);
  /** The device's sample rate, once audio runs: a value the environment provides to the code. */
  sampleRate = $state(48000);
  readonly env = $derived({ SAMPLE_RATE: this.sampleRate, A4: 440 });
  /** A MIDI file's text, read (its lines that say nothing are its diagnostics); null for a piece's code. */
  readonly midi = $derived(isMidiText(this.#code) ? parseMidiText(this.#code) : null);
  /**
   * A fragment opened (#623): its id and the facets its points name; null for a piece. Read only, and heard through
   * cells' audition: its text, then the host's lines (`audition`).
   */
  fragment = $state.raw<{ readonly id: string; readonly facets: readonly string[] } | null>(null);
  /** Its `from` ids, as the code view paints them: links, each with its fragment's facet (#624). */
  readonly links = $derived(this.midi ? [] : linksOf(this.#code, mine.entries));
  /** The parts it gives, where it is a document of fragments (cells decision 082: Kinderlieder); none for any other. */
  readonly parts = $derived(this.fragment || this.midi ? [] : documentParts(this.#code));
  /** A fragment's host: what it plays, each stand-in with the hole it fills, why it is silent alone; null for a piece. */
  readonly audition = $derived(this.fragment ? auditionOf(this.#code) : null);
  /**
   * The cells that play: the code, a fragment's code with its host's lines after it, or a MIDI file's notes written out
   * (a fixed tempo: nothing is kept in its text).
   */
  readonly cells = $derived(this.midi ? cellsFromMidi(this.midi.smf, this.midi.smf.name ?? 'MIDI file', { free: false }).source : this.audition ? this.audition.text : this.#code);
  /** What its file's lockfile recorded each `use` resolved to (none for a bare text). */
  readonly locked = $derived(this.frontmatter ? lockfileOf({ frontmatter: this.frontmatter }) : []);
  /**
   * Its loudness (cells #1215): the loudness check's `trim:` in its file's frontmatter (`pieceMeta(file).trim`, read here
   * from the frontmatter kept, so an edit doesn't parse the file again), 1 for a bare text. It stays while the code is
   * edited, so a card's `postgain=` moved is heard on top of it.
   */
  readonly trim = $derived(trimOf(this.frontmatter));
  /** The code as written, compiled (its diagnostics are the editor's: a MIDI file's are its text's). */
  readonly result = $derived.by(() => {
    // (the person's own fragments, read: a new layer compiles the piece again, #626)
    void mine.layer;
    const r = compilePiece(this.cells, this.env, this.locked);
    // (and what only the layout can tell: a plugin on a cell it doesn't fit)
    const shows = r.ok ? showProblems(r) : [];
    if (!this.midi) return shows.length ? { ...r, diagnostics: [...r.diagnostics, ...shows] } : r;
    const errors = this.midi.diagnostics.some((d) => d.severity === 'error');
    return { ...r, ok: r.ok && !errors, diagnostics: this.midi.diagnostics };
  });
  /** The piece as a file (its frontmatter, the code in its cells blocks, its prose), or the bare code. */
  readonly file = $derived(
    this.frontmatter
      ? writePiece(recorded({ frontmatter: this.frontmatter, text: this.#code, prose: this.#prose, layout: this.#layout, bare: this.#bare }, this.result.takes))
      : this.#code,
  );
  /**
   * The piece as a file to share (#626): its takes of the person's own fragments written out in their place
   * (`exportable`), so it compiles with the seed library alone, and its lockfile what that text takes. The file as it is
   * where it takes none.
   */
  exportFile(): string {
    const own = new Map(mine.layer.filed.map((f) => [f.fragment.id, f.fragment.text] as const));
    const code = exportable(this.#code, own, mine.resolve);
    if (code === this.#code) return this.file;
    // (its lines moved: one cells block, not the blocks it was read from)
    return this.frontmatter ? writePiece(recorded({ frontmatter: this.frontmatter, text: code, prose: this.#prose, bare: this.#bare }, compilePiece(code).takes)) : code;
  }
  /** Its title, from its file's frontmatter, or from its card as it stands (it follows edits). */
  readonly title = $derived(titleOf(this.file));
  readonly errors = $derived(this.result.diagnostics.filter((d) => d.severity === 'error').length);
  /** The code has errors: what's shown and played is the last version that compiled. */
  readonly stale = $derived(!this.result.ok);

  /**
   * free() values moved by hand: what plays, not what's written — until kept. Held by their place
   * among the code's free()s (the first, the second …), so rewriting can't lose them.
   */
  held = $state.raw<Map<number, number | string>>(new Map());
  readonly playedCode = $derived(this.held.size && this.result.ok && !this.midi ? withHeld(this.#code, this.result, this.held) : this.cells);
  readonly playedResult = $derived(this.playedCode === this.cells ? this.result : compilePiece(this.playedCode, this.env, this.locked));

  // (the last version that compiled, and the text it was compiled from: an engine in a worker compiles
  // the same piece from it. A remembered value, not state: it only changes as `good` is read.)
  #lastGood: { result: CompileResult; source: PieceSource };
  readonly good = $derived.by(() => {
    if (this.playedResult.ok)
      this.#lastGood = {
        // (with its trim, so what renders it here, `cellStudio.measure`, hears what the player and the export do)
        result: this.trim === 1 ? this.playedResult : { ...this.playedResult, trim: this.trim },
        // (the person's own fragments with it: an engine in a worker resolves through them, #626)
        source: {
          code: this.playedCode,
          env: this.env,
          locked: this.locked,
          ...(this.trim === 1 ? {} : { trim: this.trim }),
          ...(mine.layer.filed.length ? { mine: mine.layer.filed.map((f) => [f.fragment.id, f.fragment.text] as const) } : {}),
        },
      };
    return this.#lastGood;
  });
  /** What's shown and played: the last version that compiled. */
  readonly program = $derived(this.good.result);
  readonly graph = $derived(buildGraph(this.program));
  /** Its numbers (engine/stats.ts), for the sidebar's Stats: a MIDI text's are the cells it plays through. */
  readonly stats = $derived(pieceStats(this.program, this.graph, this.good.source.code));
  readonly shifts = $derived(codeShifts(this.program));
  /** Its free()s as controls, each with the address MIDI learn binds (cells' `controlsOf`, #747). */
  readonly controls = $derived(controlsOf(this.program, this.good.source.code));
  readonly muted = $derived(this.program.off);
  /** What can sound (engine/routing.ts). */
  readonly routed = $derived(routing(this.program, this.muted));
  /** The arrangement's sections (if a selector plays the piece) and the meter that drives it. */
  readonly sections = $derived(this.program.ok ? sections(this.program) : null);
  readonly mainMeter = $derived(this.program.ok ? mainTempo(this.program) : null);

  // how many free()s the code had when it last compiled: an edit that changes that leaves what was held
  // no longer fitting
  #frees: number;

  constructor(source: string) {
    const file = pieceFile(source);
    this.frontmatter = file?.frontmatter ?? null;
    this.#prose = file?.prose ?? '';
    this.#layout = file?.layout;
    this.#bare = file?.bare;
    const code = migrated(file?.text ?? source);
    this.#code = code;
    const cells = isMidiText(code) ? cellsFromMidi(parseMidiText(code).smf, 'MIDI file', { free: false }).source : code;
    const first = compilePiece(cells, undefined, file ? lockfileOf(file) : []);
    this.#lastGood = { result: first, source: { code: cells } };
    this.#frees = first.ok ? freeList(first).length : 0;
  }

  get code(): string {
    return this.#code;
  }
  /** Open a piece: a piece file (its frontmatter and prose kept, its text the code) or a bare text. */
  open(source: string): void {
    this.readOnly = false;
    this.fragment = null;
    const file = pieceFile(source);
    this.frontmatter = file?.frontmatter ?? null;
    this.#prose = file?.prose ?? '';
    this.#layout = file?.layout;
    this.#bare = file?.bare;
    this.code = migrated(file?.text ?? source);
  }
  /** Take a rewrite (Shorten's): a text, or a file (its card's migration, decision 047: what the card said of the
   * piece, its title, tags and tier, now the frontmatter's, over what the frontmatter held). */
  take(rewrite: string): void {
    if (this.readOnly) return;
    if (!isPieceFile(rewrite)) return void (this.code = rewrite);
    const file = readPiece(rewrite);
    if ('problems' in file) return;
    this.frontmatter = { ...this.frontmatter, ...file.frontmatter };
    this.code = file.text;
  }
  /** Write the code (the editor, the graph's edits, a conversion's frames); while read only, nothing is written. */
  set code(source: string) {
    if (!this.readOnly) this.#write(source);
  }
  /** Open a fragment by its text (#623): read only, heard through its host (`audition`). */
  openFragment(id: string, facets: readonly string[], text: string): void {
    this.open(text);
    this.fragment = { id, facets };
    this.readOnly = true;
  }
  /** Show a session host's text as it is, read only from now on (#478): a bare text, the one write while read only. */
  follow(text: string): void {
    this.readOnly = true;
    this.fragment = null;
    this.frontmatter = null;
    this.#prose = '';
    this.#layout = undefined;
    this.#bare = undefined;
    if (text !== this.#code) this.#write(text);
  }
  #write(source: string): void {
    this.#code = source;
    const r = this.result;
    const n = freeList(r).length;
    if (r.ok && n !== this.#frees) {
      this.#frees = n;
      if (this.held.size) this.held = new Map();
    }
  }

  /** The code with a used cell's line written in (#480): what an edit of the cell rewrites. */
  #own(name: string): string {
    return ownLine(this.#code, name, this.locked);
  }
  /** Turn a cell; one whose shift is free(…) moves its free value (the wheel and its slider are one control). */
  turn(name: string, shift: number): void {
    if (this.midi) return;
    const free = this.program.cells.get(name)?.frees.find((f) => f.key === 'shift');
    if (free && !this.#given(free.span)) this.code = setFree(this.code, free, shift);
    else this.code = setShift(this.#own(name), name, shift);
  }
  /**
   * Switch a cell (a graph id, `cell:<name>`) on or off; any other node (a product's junction) is not a cell: nothing.
   * A cell no line of the piece can carry `off` for (a template's own, a head among several of a `from` line's) isn't
   * switched: why, in cells' words (`offProblem`, yggi/cells#686), where the toggle did nothing and said nothing.
   */
  toggle(id: string): string | null {
    if (!id.startsWith('cell:') || this.midi) return null;
    const name = id.slice('cell:'.length);
    const own = this.#own(name);
    const problem = offProblem(own, name);
    if (problem) return problem;
    this.code = setOff(own, name, !this.program.cells.get(name)?.off);
    return null;
  }
  /** Add a new cell; its name. */
  add(): string {
    if (this.midi || this.readOnly) return '';
    const r = addCell(this.code);
    this.code = r.source;
    return r.name;
  }
  /**
   * A free(…) a fragment wrote, not the piece: its cell came through a `from` line (the compile's `origins`), and it
   * isn't written on that line (an attribute before `from`, decision 065 §4, is the piece's own).
   */
  #given(span: FreeSpec['span']): boolean {
    const cell = [...this.program.cells.values()].find((c) => c.frees.some((f) => f.span.line === span.line && f.span.col === span.col));
    const origin = cell && this.program.origins?.get(cell.name);
    return !!origin?.length && origin[0]!.line !== span.line;
  }
  /**
   * Move a free(…) value by hand: it plays, and the code keeps what's written until `keep`. A used fragment's is a
   * control of its copy (cells decision 143, point 7): Keep writes it on the copy's `from` line (`withHeld`). One that
   * line can't carry (a slider in a braid of several words, an attribute of a cell but a head's) isn't held: Keep
   * would lose it (docs/limits.md).
   */
  hold(spec: Pick<FreeSpec, 'span'>, v: number | string): void {
    const i = freeIndex(this.program, spec);
    if (i < 0 || this.midi || this.readOnly) return;
    if (this.#given(spec.span) && (!this.result.ok || withHeld(this.#code, this.result, new Map([[i, v]])) === this.#code)) return;
    this.held = new Map(this.held).set(i, v);
  }
  /** Write what's held into the code: everything, or one free(…) (a braid's take, from its sheet). */
  keep(spec?: Pick<FreeSpec, 'span'>): void {
    if (!spec) {
      this.code = this.playedCode;
      this.held = new Map();
      return;
    }
    const i = freeIndex(this.program, spec);
    if (i < 0 || !this.held.has(i) || !this.result.ok) return;
    const rest = new Map(this.held);
    rest.delete(i);
    this.code = withHeld(this.#code, this.result, new Map([[i, this.held.get(i)!]]));
    this.held = rest;
  }
  /** Let go of what's held: everything, or one free(…). */
  revert(spec?: Pick<FreeSpec, 'span'>): void {
    if (!spec) {
      if (this.held.size) this.held = new Map();
      return;
    }
    const i = freeIndex(this.program, spec);
    if (!this.held.has(i)) return;
    const rest = new Map(this.held);
    rest.delete(i);
    this.held = rest;
  }
}

/**
 * A piece's file with its lockfile (cells decision 054): a `use` with no entry yet records the hash it resolved to; one
 * with an entry keeps it, so a fragment the library has changed since plays its current version with the compile's
 * warning, and the file still says which version it was saved with (keeping the new one is the person's act).
 */
function recorded(file: PieceFile, uses: readonly Take[] | undefined): PieceFile {
  if (!uses?.length) return file;
  const had = new Set(lockfileOf(file).map((k) => k.id));
  return withLockfile(
    file,
    uses.map((u) => (had.has(u.id) ? { ...u, hash: null } : u)),
  );
}

/** A file's trim (cells #1215): its frontmatter's `trim:` where it is a gain above 0 (as `readPiece` checks it), else 1. */
function trimOf(frontmatter: PieceFrontmatter | null): number {
  const trim = frontmatter?.trim;
  return typeof trim === 'number' && Number.isFinite(trim) && trim > 0 ? trim : 1;
}
