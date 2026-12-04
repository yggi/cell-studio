import { PROBE_LAYOUT } from '../outputs';
import type { Edge } from '@xyflow/svelte';
import { SvelteSet } from 'svelte/reactivity';
import { type GraphModel, type GraphNode, structureKey } from '../../layout/graph';
import type { LiveState } from '../../layout/live';
import { ForceLayout } from '../../layout/physics';
import { DEFAULT_LAYOUT, TOWER_LAYOUT, type LayoutOptions } from '../../layout/options';
import type { Loom } from '../../layout/physics';
import { isSocket, SOCKET_SIZE, soundOf, towerOuts, type TowerLayer, type TowerOut } from '../../layout/towerlayout';
import type { MeterTrace } from '../../layout/state';
import { meterIndex } from '../../layout/meters';
import { towerOf, towerRanks, zoneRanks } from '../../layout/tower';
import { flowRanks } from '../../layout/ranks';
import { isSide, sideless } from '../../layout/side';
import { flowNodeOf, PETAL, physical } from '../flownode';
import { flowEdgesOf } from '../flowedges';
import { towerSetup } from '../towerSetup';
import type { GraphSnapshot } from '../snapshot';
import { defaultRowTrials, type RowTrials } from './rowTrials';
import type { FlowNode } from '../types';

/**
 * A probe: `?rows=tower` lays the graph out in rows by the frequency tower, `?rows=zones` in the tower's zones with the
 * signal path within each, every node where its output lives (layout/tower.ts, docs/notes/tower-rows.md).
 */
const ROWS = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('rows') : null;
/** The tower layout's height pull, another to compare (`?pull=.1`; 0: held): its default is TOWER_LAYOUT's. */
const PULL = typeof location !== 'undefined' && new URLSearchParams(location.search).has('pull') ? Number(new URLSearchParams(location.search).get('pull')) : null;
// (?above=0: the sockets where the forces put them, not straight above their sources, to compare: docs/notes/tower-strip.md)
const ABOVE = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('above') : null;
const towerOptions = (): Partial<LayoutOptions> => ({
  ...TOWER_LAYOUT,
  ...(PULL !== null && Number.isFinite(PULL) ? { heightPull: PULL } : {}),
  ...(ABOVE === '0' ? { socketsAbove: false } : {}),
});

/** How long a cell a held sync drops stays, fading out, before it goes (ms): `--cell-out` in app.css, and a frame. */
const LEAVING_MS = 320;
/** The ticks a fresh layout settles for before it is first drawn, and the ticks of one slice of them when a followed text's are sliced (#672). */
const SETTLE_TICKS = 220;
const SLICE_TICKS = 16;
/** The nodes of a followed text's first graph mounted in a task (#672). */
const MOUNT_BATCH = 12;

/** A socket's flow node (the tower layout): the edge into the card it ends, and whose sound that is. */
function socketNode(
  id: string,
  m: { edges: readonly { id: string; to: string; from: string; bulb?: string }[] },
  position: { x: number; y: number },
  outs: readonly TowerOut[],
): FlowNode {
  const e = m.edges.find((x) => x.to === id);
  // (on a MIDI card: its channel, which it wears for its name)
  const channel = (e && outs.find((o) => o.id === e.id)?.channel) ?? null;
  return {
    id,
    type: 'socket',
    position,
    draggable: true,
    selectable: false,
    deletable: false,
    connectable: false,
    data: { name: id, edge: e?.id ?? '', source: e ? soundOf(e).slice('cell:'.length) : '', size: SOCKET_SIZE, channel },
  };
}
/** What the edges are drawn with besides the snapshot (read when they are made, not tracked). */
export interface EdgeStyle {
  /** Not stopped (paused or playing): a routed edge is idle (PulseEdge makes it live), an unrouted one dimmed; stopped, nothing is. */
  readonly lit: boolean;
  readonly live: LiveState | null;
  /** Changes when a belt's stretch is to be drawn again (the live edges, on a piece with belts); else null. */
  readonly moment: string | null;
}

type ReaderFrom = { from: string; x: number; y: number; r: number } | null;

/** The graph's layouts: the signal path's (`flow`), or the frequency tower's (`tower`: towerlayout.ts). */
export type LayoutMode = 'flow' | 'tower';

/**
 * The graph as laid out: the snapshot drawn (one piece's program and graph, `shown`), the flow's nodes and edges made
 * from it, and where they are (a `ForceLayout`, pins, petals' slots, the splines' bends, the nets' readers, the meters'
 * nets). `sync` takes the next snapshot and swaps all of it in one go, so a component never sees one piece's edges
 * with another's program.
 */
export class GraphLayout {
  /** What's drawn: replaced whole by `sync`. */
  shown = $state.raw<GraphSnapshot>() as GraphSnapshot;
  nodes = $state.raw<FlowNode[]>([]);
  edges = $state.raw<Edge[]>([]);
  /** Where each edge's spline bends (it slips off nodes it would rest on). */
  bends = $state.raw(new Map<string, { x: number; y: number }>());
  /** Where each bus's readers come on from (a ratsnest, the readers its junctions: laid again as cells move). */
  readers = $state.raw(new Map<string, ReaderFrom>());
  /** Each meter's net (its traces to the cells it steps, through each other), as laid once the layout comes to rest. */
  net = $state.raw<readonly MeterTrace[]>([]);
  /** Counts the times the view is to be framed again (a piece opened, come to rest). */
  fitToken = $state(0);
  /** The forces, adjustable live. */
  options = $state.raw<LayoutOptions>({ ...DEFAULT_LAYOUT });
  /** Which layout lays the graph out (switched by `setMode`: laid out afresh). */
  mode = $state<LayoutMode>('flow');
  /** In the tower layout: what goes into the sound card (its node not drawn), as wires into the strips. */
  outs = $state.raw<readonly TowerOut[]>([]);
  /** The tower layout's neutral zone (decades, towerLayers): where the voices and mixers stand, the scale lifted over it. */
  zone = $state(0);
  /** The tower layout's strata (towerLayers): each node's, and the neutral zone's rows (the graph's y). */
  layers = $state.raw<ReadonlyMap<string, TowerLayer>>(new Map());
  rows = $state.raw<{ readonly gate: number; readonly voice: number; readonly mixer: number }>({ gate: 0, voice: 0, mixer: 0 });
  /** The graph as the tower layout draws it: with a socket each out. */
  drawnModel = $state.raw<GraphModel | null>(null);
  /** (the tower layout) Each selector's loom over its table: its strands (sectionloom.ts), laid again as things move. */
  looms = $state.raw<readonly Loom[]>([]);
  /** Pinned by the user (or held where they were dropped, or a turntable: see `#placed`). */
  readonly pinned = new SvelteSet<string>();

  readonly #force: ForceLayout;
  readonly #style: () => EdgeStyle;
  // pinned as placed (a turntable where it was first laid, a cell moved by its axle): not a user's pin mark
  readonly #placed = new Set<string>();
  // unnamed cells are petals: not simulated, hung on an arc above their parent
  #petalSlot = new Map<string, { parent: string; i: number; n: number }>();
  #dragging: string | null = null;
  #lastKey = '';
  #lastOpened = -1;
  // the cells a held sync dropped, still drawn while they fade out (`LEAVING_MS`)
  #leaving: ReturnType<typeof setTimeout> | null = null;
  // what the edges were last made from (`restyle` makes them again only when one of these changes)
  #madeFrom: readonly unknown[] = [];
  // while a followed text's nodes are mounted in batches (`#mountRest`): the ids mounted so far, whose edges alone are made
  #mounted: ReadonlySet<string> | null = null;

  /** `rowOrders`: rows' orders chosen ahead (the examples': tools/examples-index.ts). `style`: read when edges are made. */
  // the last snapshot given (as the piece has it, the card included): laid out again when the mode changes
  #given: GraphSnapshot;
  #opened = 0;
  // where a followed text's rows' order is chosen, off this thread (#672): null where there are no workers; and the wait for one
  readonly #rows: RowTrials | null;
  #waiting: symbol | null = null;
  #rowsFailed = false;
  // a followed text's fresh layout settling in slices (#672): ended at once by the next sync, or by destroy
  #settling: { finish: () => void; cancel: () => void } | null = null;

  constructor(first: GraphSnapshot, style: () => EdgeStyle, rowOrders?: LayoutOptions['rowOrders'], mode: LayoutMode = 'flow', rows: RowTrials | null = defaultRowTrials()) {
    this.#rows = rows;
    this.shown = first;
    this.#given = first;
    this.mode = mode;
    this.#style = style;
    // Each physics tick copies simulated positions into the flow nodes. The node under the pointer is left alone:
    // Svelte Flow owns it while dragging.
    this.#force = new ForceLayout(() => this.#tick(), { ...PROBE_LAYOUT, ...(rowOrders ? { rowOrders } : {}), ...(mode === 'tower' ? towerOptions() : {}) });
    this.options = { ...this.#force.options };
    // (at rest again — after a drag, an edit — the meter's net is laid again from where things are; the meter stays put)
    this.#force.onSettle(() => {
      const laid = this.#force.meterNet();
      if (!sameNet(laid, this.net)) this.net = laid;
    });
  }

  /**
   * Take the next snapshot: lay it out (a piece just opened, `opened` changed: afresh, and framed once it has come to
   * rest; an edit: from where things are) and make its nodes and edges, all at once.
   */
  sync(given: GraphSnapshot, opened: number, gentle = false, held = false): void {
    // (a text still settling in slices, or mounting in batches, is finished first, so that this one is laid onto it as it would
    // have been: finishing the settling begins the mounting, so until none is left)
    while (this.#settling) this.#settling.finish();
    this.#given = given;
    this.#opened = opened;
    const layout = this.#force;
    // (the tower layout: no card's node, the card everywhere: a socket each thing it hears, at that thing's height, the
    // strip at the right showing what goes in; the layers, tables, structure, voices and the audible)
    const tower = this.mode === 'tower';
    const setup = tower ? towerSetup(given.program, given.model, held) : null;
    const next = setup ? { ...given, model: setup.model } : given;
    const m = next.model;
    this.outs = tower ? towerOuts(given.program, given.model) : [];
    if (setup) {
      this.zone = setup.layered.zone;
      this.layers = setup.layered.layers;
      this.rows = setup.layered.rows;
      this.drawnModel = m;
      layout.setOptions(setup.options);
    }
    // (a probe: the rows by the frequency tower instead of the signal path, docs/notes/multiscale.md)
    if (ROWS === 'tower') layout.setOptions({ ranks: towerRanks(towerOf(next.program, m)) });
    if (ROWS === 'zones') layout.setOptions({ ranks: zoneRanks(towerOf(next.program, m, 'emit'), flowRanks(m)) });
    // a followed song's first text, whose rows' order isn't known: chosen on a worker, and laid out once it is (#672)
    if (held && opened !== this.#lastOpened && this.#deferRows({ ...m, nodes: m.nodes.filter((n) => !n.petalOf) }, () => this.sync(given, opened, gentle, held))) return;
    this.#waiting = null;
    // a piece just opened: forget where the last one's cells were (even ones of the same name)
    const justOpened = opened !== this.#lastOpened;
    if (justOpened) {
      this.#lastOpened = opened;
      layout.forget();
      // framed again once it has come to rest (clusters and tags keep growing it after the first frame)
      const off = layout.onSettle(() => {
        off();
        this.fitToken++;
      });
      for (const id of [...this.pinned]) if (!this.#placed.has(id)) this.pinned.delete(id);
    }
    const key = structureKey(m);
    const structural = key !== this.#lastKey;
    this.#lastKey = key;
    for (const id of [...this.pinned]) if (!m.nodes.some((n) => n.id === id)) this.pinned.delete(id);
    // petals hang from their parent: the physics only sees the named cells
    const kids = new Map<string, string[]>();
    for (const n of m.nodes) if (n.petalOf) kids.set(n.petalOf, [...(kids.get(n.petalOf) ?? []), n.id]);
    this.#petalSlot = new Map([...kids].flatMap(([parent, ids]) => ids.map((id, i) => [id, { parent, i, n: ids.length }] as const)));
    // (gently: a conversion's story, #390, the graph grown a cell at a time from where it is, nothing settled at once)
    // (held: a followed session's next section, its cells that stay where they were, its new ones placed at once, #496)
    const diff = layout.setGraph({ ...m, nodes: m.nodes.filter((n) => !n.petalOf) }, structural, { gentle: gentle && !justOpened, held: held && !justOpened });
    // Mostly new graph (first load, preset switch): settle before first paint, then frame it.
    const fresh = justOpened || (!gentle && !held && diff.added > diff.total / 2);
    // (what follows the settling: the graph's nodes and edges, and the snapshot itself, in one swap)
    const finish = () => {
      // turntables stay where they were first laid out (pinned): the rest flows round them
      if (justOpened)
        for (const g of m.nodes)
          if (physical(g)) {
            const p = layout.position(g.id);
            if (!p) continue;
            this.#pinAt(g.id, p.x, p.y);
            this.#placed.add(g.id);
          }
      this.shown = next;
      const meters = { index: meterIndex(m, next.program) };
      const before = this.nodes;
      // (each node its size as measured, as the one it replaces had it: the flow places a node by its centre, and one with
      // no size yet by its corner until it is measured again, a jump of half its size for a frame or more, #493)
      const measured = new Map(before.flatMap((n) => (n.measured ? [[n.id, n.measured] as const] : [])));
      // (an example's own place isn't marked pinned: only what the user pinned)
      // (notes and scopes are in the margin: layout/side.ts)
      const built = m.nodes
        .filter((g) => !isSide(g))
        .map((g: GraphNode): FlowNode =>
          isSocket(g.id)
            ? socketNode(g.id, m, this.#posOf(g.id) ?? { x: 0, y: 0 }, this.outs)
            : flowNodeOf(g, this.#posOf(g.id) ?? { x: 0, y: 0 }, this.pinned.has(g.id) && !this.#placed.has(g.id), this.#turnOf(g.id), meters, next.program),
        )
        .map((n): FlowNode => (measured.has(n.id) ? { ...n, measured: measured.get(n.id)! } : n));
      // a followed session's first text mounts its nodes a batch a task, the page free between them: drawn at once, the
      // flow's first render of the whole is the longest hold left (#672)
      const staged = held && justOpened && built.length > MOUNT_BATCH;
      this.nodes = staged ? built.slice(0, MOUNT_BATCH) : built;
      this.#mounted = staged ? new Set(this.nodes.map((n) => n.id)) : null;
      this.#makeEdges();
      if (!staged && fresh) this.fitToken++;
      if (this.#leaving) clearTimeout(this.#leaving);
      this.#leaving = null;
      if (staged) return this.#mountRest(built, fresh);
      // (held, a cell dropped fades out where it stood, as a new one fades in: nothing it had can be done with it meanwhile)
      const kept = new Set(this.nodes.map((n) => n.id));
      const gone = held && !justOpened ? before.filter((n) => !kept.has(n.id) && n.class !== 'leaving') : [];
      if (!gone.length) return;
      this.nodes = [...this.nodes, ...gone.map((n): FlowNode => ({ ...n, class: 'leaving', draggable: false, selectable: false, focusable: false }))];
      this.#leaving = setTimeout(() => {
        this.#leaving = null;
        this.nodes = this.nodes.filter((n) => n.class !== 'leaving');
      }, LEAVING_MS);
    };
    if (fresh) {
      // (meters last: where most of their edges cross nothing; those are drawn, layout/meters.ts)
      const laidNet = () => {
        layout.layNet();
        this.net = layout.meterNet();
      };
      // a followed session's first text settles in slices, the page free between them: the sound is being laid ahead (#672)
      if (held) return this.#settleInSlices(layout, () => (laidNet(), finish()));
      layout.tick(SETTLE_TICKS);
      laidNet();
    } else if (held && structural) {
      // (left at rest, it doesn't settle again: its meters' net laid here)
      const laid = layout.meterNet();
      if (!sameNet(laid, this.net)) this.net = laid;
    }
    finish();
  }

  /**
   * The rest of a followed text's nodes after its first batch, `MOUNT_BATCH` a task, with the edges between those mounted so far;
   * the whole, and its framing, after the last. The next sync mounts what is left at once, and `destroy` drops it.
   */
  #mountRest(built: readonly FlowNode[], fresh: boolean): void {
    let at = MOUNT_BATCH;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let over = false;
    const add = (to: number) => {
      this.nodes = [...this.nodes, ...built.slice(at, to)];
      at = to;
      const all = at >= built.length;
      this.#mounted = all ? null : new Set(this.nodes.map((n) => n.id));
      this.#makeEdges();
      return all;
    };
    const end = (run: boolean) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      if (this.#settling === me) this.#settling = null;
      if (!run) return;
      add(built.length);
      if (fresh) this.fitToken++;
    };
    const me = { finish: () => end(true), cancel: () => end(false) };
    this.#settling = me;
    const step = () => {
      if (add(Math.min(built.length, at + MOUNT_BATCH))) end(true);
      else timer = setTimeout(step);
    };
    timer = setTimeout(step);
  }

  /**
   * The settling of a fresh layout, `SETTLE_TICKS` ticks, in slices of `SLICE_TICKS` a task (about 22 ms each at 1.4 ms a tick, and
   * a yield between): the page is held no longer than a slice at a time, not the 300 ms the whole takes (#672). `then` runs after
   * the last. The next sync finishes it at once, and `destroy` drops it.
   */
  #settleInSlices(layout: ForceLayout, then: () => void): void {
    let left = SETTLE_TICKS;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let over = false;
    const end = (run: boolean) => {
      if (over) return;
      over = true;
      clearTimeout(timer);
      if (this.#settling === me) this.#settling = null;
      if (!run) return;
      layout.tick(left);
      then();
    };
    const me = { finish: () => end(true), cancel: () => end(false) };
    this.#settling = me;
    const step = () => {
      const n = Math.min(SLICE_TICKS, left);
      layout.tick(n);
      left -= n;
      if (left > 0) timer = setTimeout(step);
      else end(true);
    };
    step();
  }

  /**
   * A fresh graph of a shape whose rows' order isn't known, in a followed session: its trials (six layouts, 1.6 to 2.5 s on a
   * song's text) are asked of a worker, the graph is laid out when the answer comes, and until then the last one stays shown,
   * the page free: true. A later sync supersedes this one (its answer is still learned, for the next of its shape). False:
   * the order is known, there is no worker, or it failed once, and the layout chooses as it always did.
   */
  #deferRows(whole: GraphModel, again: () => void): boolean {
    if (!this.#rows) return false;
    if (this.#rowsFailed) {
      this.#rowsFailed = false;
      return false;
    }
    const trial = this.#force.rowTrial(whole);
    if (!trial) return false;
    const asked = this.#rows.ask(trial);
    if (!asked) return false;
    const mine = (this.#waiting = Symbol('rows'));
    asked.then(
      (code) => {
        this.#force.learnRows(trial.key, code);
        if (this.#waiting === mine) again();
      },
      () => {
        if (this.#waiting !== mine) return;
        // (no answer: laid out here, with the trials, as without a worker)
        this.#rowsFailed = true;
        again();
      },
    );
    return true;
  }

  /** Switch layouts: the forces' preset and the heights change, and the piece is laid out afresh and framed. */
  setMode(mode: LayoutMode): void {
    if (mode === this.mode) return;
    this.mode = mode;
    const { live: _live, radius: _radius, ...defaults } = DEFAULT_LAYOUT;
    this.#force.setOptions({
      ...defaults,
      ...PROBE_LAYOUT,
      rowOrders: this.#force.options.rowOrders,
      heights: undefined,
      held: undefined,
      strata: undefined,
      between: undefined,
      lineUp: undefined,
      rainbow: undefined,
      aside: undefined,
      columns: undefined,
      ...(mode === 'tower' ? towerOptions() : {}),
    });
    this.options = { ...this.#force.options };
    this.#lastOpened = -1;
    this.sync(this.#given, this.#opened);
  }

  /** Make the edges again if what they're drawn with changed (routing, lit, a meter's net, a belt's stretch). */
  restyle(): void {
    const s = this.#style();
    if (!same(this.#madeFrom, [this.shown, this.net, s.lit, s.moment])) this.#makeEdges();
  }

  #makeEdges(): void {
    const s = this.#style();
    this.#madeFrom = [this.shown, this.net, s.lit, s.moment];
    // (a selector's sections drawn as its loom, sectionLoom: their traces aren't drawn)
    const looms = this.#force.loomTables();
    const net = this.#force.options.sectionLoom ? this.net.filter((t) => !t.bulb && !looms.has(t.a)) : this.net;
    const made = flowEdgesOf({ ...this.shown, model: sideless(this.shown.model) }, { sizeOf: (id) => this.#sizeOf(id), net, lit: s.lit, live: s.live });
    const mounted = this.#mounted;
    this.edges = mounted ? made.filter((e) => mounted.has(e.source) && mounted.has(e.target)) : made;
  }

  /** Where a node is now. */
  position(id: string): { x: number; y: number } | undefined {
    return this.#force.position(id);
  }

  /** Svelte Flow drags a node: it owns the node meanwhile; dropped, it stays if pinned. */
  dragStart(id: string, x: number, y: number): void {
    this.#dragging = id;
    this.#force.dragStart(id, x, y);
  }
  drag(id: string, x: number, y: number): void {
    this.#force.drag(id, x, y);
  }
  dragEnd(id: string): void {
    this.#force.dragEnd(id, this.pinned.has(id));
    this.#dragging = null;
  }

  /** A node moved by its axle (a turntable): start, move, end — where it ends, it stays (pinned). */
  move(id: string, phase: 'start' | 'move' | 'end', x: number, y: number): void {
    if (phase === 'start') this.#force.dragStart(id, x, y);
    else if (phase === 'move') this.#force.drag(id, x, y);
    else {
      this.#force.dragEnd(id, true);
      this.pinned.add(id);
      this.#placed.add(id); // (its place, not a user's pin mark)
    }
  }

  togglePin(id: string): void {
    const on = !this.pinned.has(id);
    if (on) {
      this.pinned.add(id);
      const p = this.#force.position(id);
      if (p) this.#pinAt(id, p.x, p.y);
    } else {
      this.pinned.delete(id);
      this.#force.unpin(id);
    }
    this.nodes = this.nodes.map((n) => (n.id === id ? ({ ...n, data: { ...n.data, pinned: on } } as FlowNode) : n));
  }

  setForce(key: keyof LayoutOptions, value: number): void {
    this.#force.setOptions({ [key]: value });
    this.options = { ...this.#force.options };
  }
  resetForces(): void {
    const { live: _live, radius: _radius, rowOrders: _rows, ...defaults } = DEFAULT_LAYOUT;
    this.#force.setOptions({ ...defaults, ...(this.mode === 'tower' ? towerOptions() : {}) });
    this.options = { ...this.#force.options };
  }

  destroy(): void {
    if (this.#leaving) clearTimeout(this.#leaving);
    this.#waiting = null;
    this.#settling?.cancel();
    this.#rows?.destroy();
    this.#force.destroy();
  }

  #pinAt(id: string, x: number, y: number): void {
    this.#force.dragStart(id, x, y);
    this.#force.dragEnd(id, true);
    this.pinned.add(id);
  }

  #sizeOf(id: string): number | undefined {
    return (this.nodes.find((n) => n.id === id)?.data as { size?: number } | undefined)?.size;
  }

  #posOf(id: string): { x: number; y: number } | undefined {
    const slot = this.#petalSlot.get(id);
    if (!slot) return this.#force.position(id);
    const p = this.#force.position(slot.parent);
    if (!p) return undefined;
    const parentSize = this.#sizeOf(slot.parent) ?? 128;
    // fanned out on the outer side (away from the centre line): the flow runs up and down, labels hang below
    const outward = p.x < -20 ? Math.PI : 0;
    const a = outward + (slot.i - (slot.n - 1) / 2) * (slot.n > 3 ? 0.55 : 0.68);
    const d = parentSize / 2 + PETAL / 2 + 2;
    return { x: p.x + Math.cos(a) * d, y: p.y + Math.sin(a) * d };
  }

  // a tape's turn (where the layout faced its heads), to the degree: its node is redrawn only when that changes
  #turnOf(id: string): number | undefined {
    const t = this.#force.tapeTurn(id);
    return t === undefined ? undefined : Math.round(t);
  }

  #tick(): void {
    this.nodes = this.nodes.map((n): FlowNode => {
      const turn = n.type === 'material' ? this.#turnOf(n.id) : undefined;
      const turned = n.type === 'material' && turn !== undefined && turn !== n.data.turn ? { ...n, data: { ...n.data, turn } } : n;
      if (n.id === this.#dragging) return turned;
      const p = this.#posOf(n.id);
      return p ? { ...turned, position: p } : turned;
    });
    this.bends = this.#force.bends();
    this.readers = new Map([...this.#force.readers()].map(([id, t]) => [id, t && { ...t, r: t.loom ? 0 : (this.#sizeOf(t.from) ?? 0) / 2 }]));
    // (a meter's net is laid as a bus's is, again as things move: each cell joined to the nearest already joined)
    const laid = this.#force.meterNet();
    if (!sameNet(laid, this.net)) this.net = laid;
    this.looms = this.#force.options.sectionLoom ? this.#force.sectionLooms() : [];
    // (an example opens with its rows in the order chosen when the app was built: no trials)
  }
}

const sameNet = (a: readonly MeterTrace[], b: readonly MeterTrace[]) => a.length === b.length && a.every((t, i) => t.id === b[i]!.id);
const same = (a: readonly unknown[], b: readonly unknown[]) => a.length === b.length && a.every((x, i) => x === b[i]);
