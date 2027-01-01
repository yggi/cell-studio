<script lang="ts">
  /**
   * The library, one level up, through either of two lenses on one canvas (#695):
   * - **the wheel**: every piece (its card) a wheel — its own graph in miniature in the middle, its tags round the rim —
   *   and every tag a node, the size of how many pieces carry it. Pieces sharing tags gather. Laid out by the same
   *   physics as the pieces' graphs, without its ranks: a cloud, not a flow (`layout/library.ts`).
   * - **the style map** (#625): fragments, the pieces something places in style space, their meeting points and the
   *   preset styles as landmarks, on two of cells' axes (`layout/fragmentmap.ts`, laid out by `picker/StyleControls`).
   * One renderer draws both: a piece the two share is the same node, and a switch glides it from one place to the
   * other; what one lens alone has fades in or out (the fragments fly out of the wheel's Fragments cell). One zoom, the
   * wheel's (a scroll, a pinch, ctrl/⌘ + wheel, Fit).
   */
  import { foldSides, GENRES, PILL, shortTitle, sideOf, sideTitle, tagFont, type LibraryLayout } from '../layout/library';
  import { tagName } from '@yggi/cells/library';
  import { AXES } from '@yggi/cells';
  import { tick, untrack } from 'svelte';
  import PieceNode from './PieceNode.svelte';
  import LobbyCell from './LobbyCell.svelte';
  import FragmentsCell from './FragmentsCell.svelte';
  import { clusterDisc } from '../layout/clusters';
  import { matches, type Entry } from './entries';
  import { areaOf, type Box, type MapGraph, type Placed } from '../layout/fragmentmap';
  import { FACETS } from '../references';
  import { facetColour } from './theme';

  let {
    entries,
    shown,
    current,
    tag = $bindable(),
    bare = false,
    top = 0,
    refit = 0,
    lib,
    colours,
    onopen,
    onfragments,
    lens = 'wheel',
    style = null,
    facet = null,
    kinds = { piece: true, fragment: true },
    selected = null,
    words = '',
    lookup = () => undefined,
  }: {
    /** Which lens: the wheel, or the style map. */
    lens?: 'wheel' | 'style';
    /** The style map's layout (unit square, x right and y up), its graph and its two axes, by name; null until laid out. */
    style?: { readonly placed: readonly Placed[]; readonly graph: MapGraph; readonly axes: readonly [string, string] } | null;
    /** The style map's filters: a fragment's facet, and which kinds show. */
    facet?: string | null;
    kinds?: { readonly piece: boolean; readonly fragment: boolean };
    /** The card open now, by its id (its node ringed). */
    selected?: string | null;
    /** The search's words (lower case), for the style map's fragments. */
    words?: string;
    /** The library's card by its id (a fragment's, `fragment:<id>`). */
    lookup?: (id: string) => Entry | undefined;
    /** The library laid out (worked out once, by the picker). */
    lib: LibraryLayout;
    /** The view's own canvas (no frame), as the piece's graph is. */
    bare?: boolean;
    /** Room kept free at the top (controls float there). */
    top?: number;
    /** Counts requests to frame it all again. */
    refit?: number;
    /** Each tag's colour (the picker's, so they agree). */
    colours: ReadonlyMap<string, string>;
    entries: readonly Entry[];
    /** Those the search lets through (the rest are dimmed). */
    shown: ReadonlySet<string>;
    current: string | null;
    tag: string | null;
    onopen: (e: Entry) => void;
    /** Open the fragment map (#625): the fragments' cell tapped. */
    onfragments?: () => void;
  } = $props();

  // the cells beside the wheel folded at its rim, but the one opened (a tap on it): the wheel has the frame
  let openSide = $state<string | null>(null);
  const layout = $derived(foldSides(lib, openSide));
  // a piece's size, and the tags': as large as the layout has grown them (to fill the wheel)
  const PR = $derived(lib.piece);
  const tags = $derived(lib.count);
  // zoom: the wheels stay legible (a piece ~76 px across at 1); fit shows it all
  let width = $state(0);
  let height = $state(0);
  let zoom = $state(0.5);
  // (as far out as a phone needs to see all of the library at once: its width is a fifteenth of the wheel's)
  const MIN_ZOOM = 0.05;
  let scroller = $state<HTMLDivElement | null>(null);
  // the style map's box (layout units): as wide as the wheel's, as tall as the frame's shape makes it (a phone's tall
  // room is all map), from the same corner, so a zoom reads the same in both lenses
  const styleBox = $derived({ w: layout.w, h: Math.max(0.3 * layout.w, (layout.w * Math.max(1, height - top - 8)) / Math.max(1, width - 8)) });
  // how far the lens has turned: 0 the wheel, 1 the style map; between, a glide
  let mix = $state(untrack(() => (lens === 'style' ? 1 : 0)));
  let turning = 0;
  $effect(() => {
    const to = lens === 'style' ? 1 : 0;
    const from = untrack(() => mix);
    if (from === to) return;
    cancelAnimationFrame(turning);
    const still = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
    // (the zoom turns with it, from where it is to the other lens's fit: the fading lens keeps its scale meanwhile)
    const [z0, z1] = untrack(() => [zoom, fitZoom(to)]);
    untrack(() => ((openSide = null), scroller?.scrollTo(0, 0)));
    if (still) return void ((mix = to), (zoom = z1));
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 600);
      const e = k * k * (3 - 2 * k);
      mix = from + (to - from) * e;
      zoom = z0 + (z1 - z0) * e;
      if (k < 1) turning = requestAnimationFrame(step);
    };
    turning = requestAnimationFrame(step);
    return () => cancelAnimationFrame(turning);
  });
  // the canvas: the lens's box (both while it turns)
  const box = $derived(mix === 0 ? { w: layout.w, h: layout.h } : mix === 1 ? styleBox : { w: Math.max(layout.w, styleBox.w), h: Math.max(layout.h, styleBox.h) });
  // fit: all of it in the frame, both ways — and where it opens
  /** The zoom that shows all of a lens's box, both ways. */
  const fitZoom = (to: number) => {
    const b = to ? styleBox : layout;
    return Math.max(MIN_ZOOM, Math.min(1.6, (width - 8) / b.w, (height - top - 8) / b.h));
  };
  const fit = (to = lens === 'style' ? 1 : 0) => {
    openSide = null;
    zoom = fitZoom(to);
    requestAnimationFrame(() => scroller?.scrollTo(0, 0));
  };
  let fitted = false;
  let lastRefit = 0;
  $effect(() => {
    if (refit !== lastRefit) {
      lastRefit = refit;
      fit();
    }
  });
  $effect(() => {
    if (!fitted && width > 0 && height > 0) {
      fitted = true;
      fit();
      // (a phone opens on the middle of the wheel, zoomed in until the titles read at 11 px: the whole wheel is too
      // small there to read them)
      if (width < 600) {
        zoom = Math.max(zoom, Math.min(2.5, 11 / (PILL * (lib.fullScale || lib.tagScale))));
        requestAnimationFrame(() => requestAnimationFrame(() => scroller?.scrollTo(px(-layout.x0) - scroller.clientWidth / 2, px(-layout.y0) - (scroller.clientHeight - top) / 2)));
      }
    }
  });
  // zoom, keeping the point (fx, fy) in the frame where it is
  // zoom, keeping the point under the fingers (fx, fy: in the frame) where it is — measured, not assumed:
  // the cloud may be centred in its frame (auto margins), so where it starts is read from the page
  let canvasEl = $state<HTMLDivElement | null>(null);
  async function zoomAt(next: number, fx: number, fy: number) {
    if (!scroller || !canvasEl) return;
    const z = Math.max(MIN_ZOOM, Math.min(2.5, next));
    if (z === zoom) return;
    const frame = scroller.getBoundingClientRect();
    const before = canvasEl.getBoundingClientRect();
    // the layout point under the fingers
    const ux = (frame.left + fx - before.left) / zoom;
    const uy = (frame.top + fy - before.top) / zoom;
    zoom = z;
    await tick();
    if (!scroller || !canvasEl) return;
    const after = canvasEl.getBoundingClientRect();
    scroller.scrollLeft += after.left + ux * z - (frame.left + fx);
    scroller.scrollTop += after.top + uy * z - (frame.top + fy);
  }
  // pinch (two fingers), and ctrl/⌘ + wheel or a trackpad's pinch
  $effect(() => {
    const el = scroller;
    if (!el) return;
    let start: { d: number; z: number } | null = null;
    const spread = (t: TouchList) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
    const mid = (t: TouchList) => {
      const r = el.getBoundingClientRect();
      return [(t[0].clientX + t[1].clientX) / 2 - r.left, (t[0].clientY + t[1].clientY) / 2 - r.top] as const;
    };
    const onstart = (e: TouchEvent) => {
      if (e.touches.length === 2) start = { d: spread(e.touches), z: zoom };
    };
    const onmove = (e: TouchEvent) => {
      if (!start || e.touches.length !== 2) return;
      e.preventDefault();
      const [fx, fy] = mid(e.touches);
      zoomAt(start.z * (spread(e.touches) / start.d), fx, fy);
    };
    const onend = (e: TouchEvent) => {
      if (e.touches.length < 2) start = null;
    };
    const onwheel = (e: WheelEvent) => {
      if (!e.ctrlKey && !e.metaKey) return;
      e.preventDefault();
      const r = el.getBoundingClientRect();
      zoomAt(zoom * Math.exp(-e.deltaY / 300), e.clientX - r.left, e.clientY - r.top);
    };
    el.addEventListener('touchstart', onstart, { passive: true });
    el.addEventListener('touchmove', onmove, { passive: false });
    el.addEventListener('touchend', onend);
    el.addEventListener('wheel', onwheel, { passive: false });
    return () => {
      el.removeEventListener('touchstart', onstart);
      el.removeEventListener('touchmove', onmove);
      el.removeEventListener('touchend', onend);
      el.removeEventListener('wheel', onwheel);
    };
  });
  // a label shows when there's room — or for the piece under a pointer, or held
  let peek = $state<string | null>(null);
  let holding: ReturnType<typeof setTimeout> | null = null;
  const px = (u: number) => u * zoom;
  // a piece at the full view is its title, a pill: as the layout sized it, but no larger than 18 px …
  const title = $derived(px(PILL * lib.tagScale));
  const pillFont = $derived(Math.max(8, Math.min(18, title)));
  // (with less room than that, a title would lie over its neighbours': a piece is a dot until zoomed in, or under the pointer)
  // (on the style map, where it has room among the others' names: `styleRoom`)
  const roomy = (id: string) => mix < 1 || styleRoom.pieces.has(id);
  const legible = (id: string) => (title >= 8 && roomy(id)) || peek === id;
  // … and zoomed in, its wheel grows behind it: from nothing where its title would be 12 px to whole at 20
  // (and whole for the piece under the pointer, or held)
  const grown = (id: string) => (peek === id ? 1 : roomy(id) ? Math.max(0, Math.min(1, (title - 12) / 8)) : 0);
  // the style map's places (layout units), by key: a node's unit square spread over the box, a margin round it
  const SM = $derived(0.04 * styleBox.w);
  const styleAt = $derived(
    new Map((style?.placed ?? []).map((p) => [p.node.key, { x: layout.x0 + SM + p.x * (styleBox.w - 2 * SM), y: layout.y0 + SM + (1 - p.y) * (styleBox.h - 2 * SM) }])),
  );
  // (on the wheel, what the style map alone has sits in the Fragments cell: it flies out of it)
  const home = $derived({ x: layout.fragments.x, y: layout.fragments.y });
  /** Where a node is drawn (layout units): its wheel place and its style place, as far between as the lens has turned. */
  function at(id: string): { x: number; y: number } | null {
    const w = layout.at.get(id) ?? (styleAt.has(id) ? home : null);
    const s = styleAt.get(id) ?? w;
    if (!w || !s) return null;
    return mix === 0 ? w : mix === 1 ? s : { x: w.x + (s.x - w.x) * mix, y: w.y + (s.y - w.y) * mix };
  }
  const pos = (id: string) => {
    const p = at(id);
    return p ? { x: px(p.x - layout.x0), y: px(p.y - layout.y0) } : null;
  };
  // how much of a node shows: what both lenses have, fully; what one has, as far as the lens has turned to it
  const onStyle = (id: string) => styleAt.has(id);
  const pieceShows = (id: string) => (onStyle(`p:${id}`) ? 1 : 1 - mix);
  // lit: what the chosen tag carries; dim: what the search leaves out
  // zoomed out, a tag only one piece carries says little: left out (and its wash)
  const shownTag = (t: string) => zoom >= 0.6 || (tags.get(t) ?? 0) > 1 || tag === t;
  // (on the wheel, the genres are its rim, and the tutorial and the MIDI library their cells': no pill, no wash of their own)
  const asNode = (t: string) => shownTag(t) && tagHasVisible(t) && !onRim(t);
  const isGenre = (t: string) => (GENRES as readonly string[]).includes(t);
  const onRim = (t: string) => (!!layout.ring && isGenre(t)) || layout.sides.some((s) => s.tag === t);
  const inSide = (e: Entry) => layout.sides.some((s) => s.tag === sideOf(e));
  // (a folded cell's pieces are not drawn: it says how many it holds)
  const folded = (e: Entry) => layout.sides.some((s) => s.folded && s.tag === sideOf(e));
  const foldedId = (id: string) => layout.sides.some((s) => s.folded && s.order.includes(id));
  // searching: what doesn't match is gone (as in the cards), not dimmed — and a tag left with no
  // piece showing goes with it
  const searching = $derived(shown.size < entries.length);
  const visible = (id: string) => !searching || shown.has(id);
  const tagHasVisible = (t: string) => !searching || entries.some((e) => shown.has(e.id) && e.tags.includes(t));
  // a search frames what it found (and, cleared, the whole library again)
  let lastShown = '';
  $effect(() => {
    const key = searching ? [...shown].sort().join(',') : '';
    if (key === lastShown) return;
    lastShown = key;
    // (the style map frames nothing: what it doesn't find dims where it is)
    if (lens === 'style') return;
    if (!searching) return void fit();
    const found = entries.filter((e) => shown.has(e.id));
    // (everything found in one cell beside the wheel: it opens)
    const homes = new Set(found.map(sideOf));
    openSide = homes.size === 1 ? ([...homes][0] ?? null) : null;
    // (each piece found with room round it; one in a folded cell, that cell whole)
    const boxes = found.flatMap((e) => {
      const c = layout.sides.find((s) => s.folded && s.tag === sideOf(e));
      const p = layout.at.get(`p:${e.id}`);
      return c ? [{ x: c.x, y: c.y, r: c.r + 20 }] : p ? [{ ...p, r: PR * 2.5 }] : [];
    });
    if (!boxes.length) return;
    frame(Math.min(...boxes.map((b) => b.x - b.r)), Math.max(...boxes.map((b) => b.x + b.r)), Math.min(...boxes.map((b) => b.y - b.r)), Math.max(...boxes.map((b) => b.y + b.r)));
  });
  // the view on a box (layout units): as large as the frame holds it, in the middle
  // (`least`: at least this zoom, the box's middle in the middle)
  function frame(x0: number, x1: number, y0: number, y1: number, least = 0) {
    if (!scroller) return;
    zoom = Math.max(MIN_ZOOM, least, Math.min(1.6, width / (x1 - x0), (height - top) / (y1 - y0)));
    void tick().then(() => {
      if (!scroller) return;
      scroller.scrollLeft = ((x0 + x1) / 2 - layout.x0) * zoom - width / 2;
      scroller.scrollTop = ((y0 + y1) / 2 - layout.y0) * zoom - (height - top) / 2;
    });
  }
  // a folded cell opened: the view flies to it, whole, or (a small screen) close enough that its titles read
  function unfold(t: string) {
    openSide = t;
    const c = layout.sides.find((s) => s.tag === t);
    if (c) frame(c.x - c.r - 40, c.x + c.r + 40, c.y - c.r - 40, c.y + c.r + 40, 8.5 / (PILL * lib.tagScale));
  }
  // a tag's cluster: the pieces showing that carry it (two or more; the rim's genres have their arc)
  const clusters = $derived.by(() =>
    [...tags]
      .filter(([t, n]) => n > 1 && shownTag(t) && !onRim(t))
      .map(([t]) => {
        // (the wheel's pieces: a cell beside it has its own rim, no washes)
        const ms = entries
          .filter((e) => visible(e.id) && e.tags.includes(t) && !inSide(e))
          .map((e) => layout.at.get(`p:${e.id}`))
          .filter((p): p is { x: number; y: number } => !!p);
        if (ms.length < 2) return null;
        // (no wider than a few pieces: a tag carried all over the wheel washes only its heart)
        const c = clusterDisc(ms, PR * 0.6, PR * 2);
        return { tag: t, ...c, r: Math.min(c.r, PR * 3.2) };
      })
      .filter((c) => c !== null),
  );
  const lit = (e: Entry) => (!tag || e.tags.includes(tag)) && shown.has(e.id) && (mix < 1 || (kinds.piece && facet === null));
  // ---- the style map's own: its fragments, meeting points and landmarks, its ties, its frame and its names
  // (the preset styles' areas on the two axes shown, and a box of the unit square in pixels, as `styleAt` spreads it)
  const styleAreas = $derived(
    style
      ? style.placed.flatMap((p) => {
          const a = p.node.kind === 'style' ? areaOf(p.node, style.axes[0], style.axes[1]) : null;
          return a ? [{ key: p.node.key, ...a }] : [];
        })
      : [],
  );
  const mapBox = (b: Box) => {
    const [w, h] = [styleBox.w - 2 * SM, styleBox.h - 2 * SM];
    return { x: px(SM + b.x0 * w), y: px(SM + (1 - b.y1) * h), w: Math.max(1, px((b.x1 - b.x0) * w)), h: Math.max(1, px((b.y1 - b.y0) * h)) };
  };
  const styleOnly = $derived((style?.placed ?? []).filter((p) => p.node.kind !== 'piece'));
  const styleLit = (p: Placed): boolean => {
    if (p.node.kind === 'style') return true;
    if (p.node.kind === 'meeting') return facet === null && !words && kinds.piece && kinds.fragment;
    if (!kinds.fragment || (facet !== null && p.node.facet !== facet)) return false;
    if (!words) return true;
    const e = lookup(`fragment:${p.node.label}`);
    return !!e && matches(e, words);
  };
  // (a node's radius is a share of the square: of the box's shorter side, in px, grown with the zoom but only so far)
  const rOf = (p: Placed) => Math.max(2.5, Math.min(16, px(p.r * Math.min(styleBox.w, styleBox.h))));
  const axisOf = (name: string) => AXES.find((a) => a.name === name) ?? AXES[0]!;
  // names, on the style map: each where it has room, the open card's first, then the landmarks, then the pieces (a
  // title's pill, or its wheel once grown), then the larger fragments; one that would cross a name placed already isn't
  // drawn, and a piece with no room is a dot (worked out once the lens has turned)
  const styleRoom = $derived.by(() => {
    const names: { key: string; text: string; x: number; y: number; landmark: boolean }[] = [];
    const pieces = new Set<string>();
    if (mix < 1 || !style) return { names, pieces };
    const placed: { x0: number; x1: number; y0: number; y1: number }[] = [];
    const free = (b: { x0: number; x1: number; y0: number; y1: number }, forced: boolean) => {
      if (!forced && placed.some((o) => o.x0 < b.x1 && b.x0 < o.x1 && o.y0 < b.y1 && b.y0 < o.y1)) return false;
      placed.push(b);
      return true;
    };
    const named = (p: Placed) => {
      const c = pos(p.node.key);
      if (!c) return;
      const [x, y, w] = [c.x, c.y - rOf(p) - 4, p.node.label.length * 6.2 + 4];
      if (free({ x0: x - w / 2, x1: x + w / 2, y0: y - 11, y1: y + 2 }, `fragment:${p.node.label}` === selected))
        names.push({ key: p.node.key, text: p.node.label, x, y, landmark: p.node.kind === 'style' });
    };
    for (const p of styleOnly) if (p.node.kind === 'style') named(p);
    const first = (e: Entry) => (e.id === selected || e.id === current ? 0 : 1);
    for (const e of entries.filter((e) => onStyle(`p:${e.id}`) && visible(e.id) && lit(e)).sort((a, b) => first(a) - first(b))) {
      const c = pos(`p:${e.id}`);
      if (!c) continue;
      const g = Math.max(0, Math.min(1, (title - 12) / 8));
      const d = px(2 * (lib.wheel.get(`p:${e.id}`) ?? PR)) * g;
      // (a pill's width as its words take it, 0.62 em a letter, its padding, and 4 px between)
      const w = Math.max(d, pillFont * (0.62 * shortTitle(e.title).length + 1.3) + 4);
      const h = Math.max(d, pillFont * 1.4);
      if (free({ x0: c.x - w / 2, x1: c.x + w / 2, y0: c.y - h / 2, y1: c.y + h / 2 }, first(e) === 0)) pieces.add(e.id);
    }
    for (const p of styleOnly.filter((p) => p.node.kind === 'fragment' && styleLit(p)).sort((a, b) => b.r - a.r)) named(p);
    return { names, pieces };
  });
  const styleNames = $derived(styleRoom.names);
  const openStyle = (p: Placed) => {
    const e = p.node.kind === 'fragment' ? lookup(`fragment:${p.node.label}`) : undefined;
    if (e && styleLit(p)) onopen(e);
  };
</script>

<div class={['frame', { bare }]} bind:clientWidth={width} bind:clientHeight={height} data-lens={lens} data-zoom={zoom.toFixed(3)} data-mix={mix.toFixed(2)}>
  <div class="zoom" role="group" aria-label="Zoom">
    <button onclick={() => (zoom = Math.max(0.25, zoom / 1.25))} aria-label="Zoom out">−</button>
    <button onclick={() => fit()}>Fit</button>
    <button onclick={() => (zoom = Math.min(2, zoom * 1.25))} aria-label="Zoom in">+</button>
  </div>
  <div class="scroll" bind:this={scroller} style:padding-top="{top}px">
    <div class="canvas" bind:this={canvasEl} style:width="{px(box.w)}px" style:height="{px(box.h)}px">
      <!-- the wheel's own, fading as the lens turns to the style map, and inert there -->
      <div class="lens" style:opacity={mix ? 1 - mix : undefined} inert={mix === 1} hidden={mix === 1}>
        <!-- the library as a wheel: the genres its rim, everything else inside -->
        {#if layout.ring}
          {const c = $derived({ x: px(-layout.x0), y: px(-layout.y0) })}
          {const R = $derived(px(layout.ring.r))}
          {const band = $derived(px(64))}
          {const n = $derived(layout.ring.genres.length)}
          <svg class="ring" width={px(layout.w)} height={px(layout.h)} aria-hidden="true">
            <defs>
              <radialGradient id="disc">
                <stop offset="0%" stop-color="var(--surface)" />
                <stop offset="100%" stop-color="var(--wheel-disc)" />
              </radialGradient>
            </defs>
            <circle cx={c.x} cy={c.y} r={R - band / 2} fill="url(#disc)" />
            {#each layout.ring.genres as g (g.tag)}
              {const a0 = $derived(g.angle - Math.PI / n + 0.02)}
              {const a1 = $derived(g.angle + Math.PI / n - 0.02)}
              {const ro = $derived(R + band / 2)}
              {const ri = $derived(R - band / 2)}
              {const pt = $derived((r: number, a: number) => `${c.x + r * Math.cos(a)},${c.y + r * Math.sin(a)}`)}
              {const below = $derived(Math.sin(g.angle) > 0.2)}
              <path
                class={['seg', { dim: tag !== null && tag !== g.tag }]}
                d="M{pt(ro, a0)} A{ro},{ro} 0 0 1 {pt(ro, a1)} L{pt(ri, a1)} A{ri},{ri} 0 0 0 {pt(ri, a0)}Z"
                style:fill={colours.get(g.tag)}
              />
              <path id="genre-{tagName(g.tag)}" d={below ? `M${pt(R, a1)} A${R},${R} 0 0 0 ${pt(R, a0)}` : `M${pt(R, a0)} A${R},${R} 0 0 1 ${pt(R, a1)}`} fill="none" />
              <text class="segname" font-size={Math.max(12, px(30))} dy="0.35em">
                <textPath href="#genre-{tagName(g.tag)}" startOffset="50%" text-anchor="middle">{tagName(g.tag).toUpperCase()}</textPath>
              </text>
            {/each}
          </svg>
          <!-- (the segments answer taps, like the tags they are) -->
          {#each layout.ring.genres as g (g.tag)}
            {const R2 = $derived(px(layout.ring.r))}
            <button
              class="unstyled segtap"
              style:left="{c.x + R2 * Math.cos(g.angle)}px"
              style:top="{c.y + R2 * Math.sin(g.angle)}px"
              style:width="{px(260)}px"
              style:height="{px(90)}px"
              onclick={() => (tag = tag === g.tag ? null : g.tag)}
              aria-pressed={tag === g.tag}
              aria-label="{tagName(g.tag)}: light its pieces"
            ></button>
          {/each}
        {/if}
        <!-- the lobby's cell (#478): the Jambot sessions open, live, beside the wheel -->
        <LobbyCell disc={{ x: px(layout.lobby.x - layout.x0), y: px(layout.lobby.y - layout.y0), r: px(layout.lobby.r) }} />
        <!-- the fragments' cell (#625): the seed library's facets; a tap opens the map -->
        {#if onfragments}
          <FragmentsCell disc={{ x: px(layout.fragments.x - layout.x0), y: px(layout.fragments.y - layout.y0), r: px(layout.fragments.r) }} onopen={onfragments} />
        {/if}
        <!-- the tutorial and the MIDI library: cells of their own beside the wheel, their pieces in order along a thread -->
        {#each layout.sides.filter((t) => t.folded) as t (t.tag)}
          {const R = $derived(px(t.r))}
          {const n = $derived(searching ? entries.filter((e) => sideOf(e) === t.tag && shown.has(e.id)).length : t.order.length)}
          <!-- (folded: a small disc at the wheel's rim, its name and how many pieces it holds; a tap opens it) -->
          <button
            class={['unstyled satellite', { dim: (tag !== null && tag !== t.tag) || (searching && !n) }]}
            style:left="{px(t.x - layout.x0)}px"
            style:top="{px(t.y - layout.y0)}px"
            style:width="{2 * R}px"
            style:height="{2 * R}px"
            style:--hue={colours.get(t.tag)}
            style:border-width="{Math.max(3, px(14))}px"
            onclick={() => unfold(t.tag)}
            aria-label="{tagName(t.tag)}: {n} pieces, open it"
          >
            <span
              class="name"
              style:font-size="{Math.max(
                6,
                Math.min(
                  px(24),
                  (1.5 * R) /
                    (0.7 *
                      Math.max(
                        ...tagName(t.tag)
                          .split(' ')
                          .map((w) => w.length),
                      )),
                ),
              )}px"
            >
              {tagName(t.tag)}
            </span>
            <span class="count" style:font-size="{Math.max(11, Math.min(px(40), R * 0.42))}px">{n}</span>
          </button>
        {/each}
        {#each layout.sides.filter((t) => !t.folded) as t, i (t.tag)}
          {const c = $derived({ x: px(t.x - layout.x0), y: px(t.y - layout.y0) })}
          {const R = $derived(px(t.r))}
          {const band = $derived(px(40))}
          {const pt = $derived((r: number, a: number) => `${c.x + r * Math.cos(a)},${c.y + r * Math.sin(a)}`)}
          {const name = $derived(tagName(t.tag).toUpperCase())}
          <svg class="ring" width={px(layout.w)} height={px(layout.h)} aria-hidden="true">
            <defs>
              <radialGradient id="side-disc-{i}">
                <stop offset="0%" stop-color="var(--surface)" />
                <stop offset="100%" stop-color="var(--wheel-disc)" />
              </radialGradient>
            </defs>
            <circle cx={c.x} cy={c.y} r={R - band / 2} fill="url(#side-disc-{i})" />
            <circle class={['seg', { dim: tag !== null && tag !== t.tag }]} cx={c.x} cy={c.y} r={R} fill="none" stroke-width={band} style:stroke={colours.get(t.tag)} />
            <path id="side-rim-{i}" d="M{pt(R, Math.PI)} A{R},{R} 0 0 1 {pt(R, 0)}" fill="none" />
            <!-- (its name along the upper half of its rim, as large as the genres' but over the top of it only: clear of the pills along its sides) -->
            <text class="segname" font-size={Math.min(Math.max(12, px(26)), (Math.PI * R * 0.55) / (0.84 * name.length))} dy="0.35em">
              <textPath href="#side-rim-{i}" startOffset="50%" text-anchor="middle">{name}</textPath>
            </text>
            <polyline
              class="thread"
              points={t.order
                .map(pos)
                .filter((p) => p !== null)
                .map((p) => `${p.x},${p.y}`)
                .join(' ')}
            />
          </svg>
          <button
            class="unstyled segtap"
            style:left="{c.x}px"
            style:top="{c.y - R}px"
            style:width="{px(300)}px"
            style:height="{px(70)}px"
            onclick={() => (openSide = null)}
            aria-label="{tagName(t.tag)}: fold it"
          ></button>
        {/each}
        <!-- clusters: the pieces a tag gathers, washed in its colour (as cells tagged alike in a piece's graph) -->
        {#each clusters as c (c.tag)}
          <div
            class={['cluster', { off: tag !== null && tag !== c.tag }]}
            style:left="{px(c.x - layout.x0)}px"
            style:top="{px(c.y - layout.y0)}px"
            style:width="{px(c.r * 2)}px"
            style:height="{px(c.r * 2)}px"
            style:--hue={colours.get(c.tag)}
          ></div>
        {/each}
        <!-- a lit tag's pieces: tied to it -->
        {#if tag}
          <svg width={px(layout.w)} height={px(layout.h)} aria-hidden="true">
            {#each layout.edges.filter((e) => e.target === `t:${tag}` && visible(e.source.slice(2)) && !foldedId(e.source)) as e (e.id)}
              {const a = $derived(pos(e.source))}
              {const b = $derived(pos(e.target))}
              {#if a && b}<line x1={a.x} y1={a.y} x2={b.x} y2={b.y} />{/if}
            {/each}
          </svg>
        {/if}
        {#each [...tags].filter(([t]) => asNode(t)) as [t, n] (t)}
          {const p = $derived(pos(`t:${t}`))}
          {#if p}
            <button
              class={['tagnode', { genre: isGenre(t), on: tag === t, dim: tag !== null && tag !== t }]}
              style:left="{p.x}px"
              style:top="{p.y}px"
              style:font-size="{Math.max(isGenre(t) ? 11 : 9, Math.min(26, px(tagFont(n) * lib.tagScale)))}px"
              style:--hue={colours.get(t)}
              onclick={() => (tag = tag === t ? null : t)}
              aria-pressed={tag === t}
            >
              {tagName(t)}
            </button>
          {/if}
        {/each}
      </div>
      {#if mix > 0 && style}
        <!-- the style map's own, showing as the lens turns to it: its frame and the axes' ends, the ties, its
             landmarks, meeting points and fragments, and their names -->
        {const [fx, fy] = $derived([px(SM), px(SM)])}
        {const [fw, fh] = $derived([px(styleBox.w - 2 * SM), px(styleBox.h - 2 * SM)])}
        <div class="lens" style:opacity={mix < 1 ? mix : undefined} inert={mix < 1}>
          <svg class="map" width={px(box.w)} height={px(box.h)} aria-hidden="true">
            <rect x={fx} y={fy} width={fw} height={fh} class="mapframe" />
            <text x={fx} y={fy + fh + 14} class="end">{axisOf(style.axes[0]).ends[0]}</text>
            <text x={fx + fw} y={fy + fh + 14} class="end right">{axisOf(style.axes[0]).ends[1]}</text>
            <text x={fx - 6} y={fy + fh} class="end" transform="rotate(-90 {fx - 6} {fy + fh})">{axisOf(style.axes[1]).ends[0]}</text>
            <text x={fx - 6} y={fy} class="end right" transform="rotate(-90 {fx - 6} {fy})">{axisOf(style.axes[1]).ends[1]}</text>
            <!-- the preset styles' areas (cells decision 132) and, faint round each, the blend to one reach past its
                 edge (decision 145): drawn under everything else -->
            {#each styleAreas as a (a.key)}
              {const o = $derived(mapBox(a.outer))}
              {const n = $derived(mapBox(a.inner))}
              <rect class="blend" x={o.x} y={o.y} width={o.w} height={o.h} rx="6" />
              <rect class="area" x={n.x} y={n.y} width={n.w} height={n.h} rx="4" />
            {/each}
            {#if mix === 1}
              {#each style.graph.edges as [a, b], i (i)}
                {const p = $derived(pos(a))}
                {const q = $derived(pos(b))}
                {#if p && q}<line class="tie" x1={p.x} y1={p.y} x2={q.x} y2={q.y} />{/if}
              {/each}
            {/if}
            {#each styleOnly as n (n.node.key)}
              {const c = $derived(pos(n.node.key))}
              {const on = $derived(styleLit(n))}
              {const held = $derived(n.anchors[0] !== null || n.anchors[1] !== null)}
              {#if c}
                {#if n.node.kind === 'fragment'}
                  <!-- svelte-ignore a11y_no_noninteractive_tabindex (a fragment is a button exactly when it is focusable: what can be opened) -->
                  <circle
                    cx={c.x}
                    cy={c.y}
                    r={rOf(n)}
                    class={['frag', { loose: !held, own: n.node.own === true, dim: !on, selected: `fragment:${n.node.label}` === selected }]}
                    style:--c={n.node.facet ? facetColour(n.node.facet, FACETS) : undefined}
                    data-key={n.node.key}
                    role={on ? 'button' : undefined}
                    tabindex={on && mix === 1 ? 0 : undefined}
                    aria-hidden={on ? undefined : 'true'}
                    aria-label={on ? `${n.node.own ? 'Your fragment' : 'Fragment'} ${n.node.label}` : undefined}
                    onclick={() => openStyle(n)}
                    onkeydown={(e) => e.key === 'Enter' && openStyle(n)}
                  />
                {:else}
                  <circle cx={c.x} cy={c.y} r={rOf(n)} class={n.node.kind} data-key={n.node.key} />
                {/if}
              {/if}
            {/each}
            {#each styleNames as l (l.key)}
              <text x={l.x} y={l.y} class={['name', { landmark: l.landmark }]}>{l.text}</text>
            {/each}
          </svg>
        </div>
      {/if}
      {#each entries.filter((e) => visible(e.id) && (!folded(e) || (mix > 0 && onStyle(`p:${e.id}`))) && pieceShows(e.id) > 0) as e (e.id)}
        {const p = $derived(pos(`p:${e.id}`))}
        {#if p}
          {const d = $derived(px(2 * (lib.wheel.get(`p:${e.id}`) ?? PR)))}
          {const g = $derived(grown(e.id))}
          <button
            class={['unstyled piece', { dim: !lit(e), peeking: peek === e.id, current: e.id === current }]}
            style:opacity={pieceShows(e.id) < 1 ? pieceShows(e.id) : undefined}
            inert={pieceShows(e.id) < 1}
            style:left="{p.x}px"
            style:top="{p.y}px"
            style:width="{d}px"
            style:height="{d}px"
            style:margin="{-d / 2}px 0 0 {-d / 2}px"
            onclick={() => onopen(e)}
            onpointerenter={(ev) => ev.pointerType === 'mouse' && (peek = e.id)}
            onpointerleave={() => peek === e.id && (peek = null)}
            onpointerdown={(ev) => {
              if (ev.pointerType !== 'mouse') holding = setTimeout(() => (peek = e.id), 350);
            }}
            onpointerup={() => holding && clearTimeout(holding)}
            onpointercancel={() => {
              if (holding) clearTimeout(holding);
              peek = null;
            }}
            oncontextmenu={(ev) => ev.preventDefault()}
            aria-label="{e.title}: details"
          >
            {#if g > 0}
              <!-- (its miniature only once its wheel shows: fetched and drawn when zoomed in to) -->
              <!-- (its facts in a row just under its title: the title's foot, in the wheel's own unscaled px) -->
              {const foot = $derived(d * (0.5 + 0.24 * g) + pillFont * 0.85 + 3)}
              <span class="grow" style:transform="scale({g})">
                <PieceNode entry={e} {colours} size={d} petals={d * g >= 96} podsAt={d / 2 + (foot - d / 2) / g} current={e.id === current} miniature={lib.done} />
              </span>
            {/if}
            {#if legible(e.id)}
              <span class="title" style:top="{50 + 24 * g}%" style:font-size="{pillFont}px">{inSide(e) ? sideTitle(e) : shortTitle(e.title)}</span>
            {:else}
              <span class="dot" style:width="{Math.max(4, Math.min(10, px(PILL * lib.tagScale) * 0.8))}px"></span>
            {/if}
          </button>
        {/if}
      {/each}
    </div>
  </div>
</div>

<style>
  .frame {
    position: relative;
    /* (its own layers, the pieces' and the words' up to its zoom's 10, stay under what the picker floats over it: its
       search, on a phone scrolled under it) */
    isolation: isolate;
    flex: 1;
    min-height: 60svh;
    border-radius: var(--radius);
    background: var(--surface);
    border: 1px solid var(--line);
    overflow: hidden;
  }
  .scroll {
    position: absolute;
    inset: 0;
    overflow: auto;
    overscroll-behavior: contain;
    display: flex;
    touch-action: pan-x pan-y; /* (a pinch here is ours, not the page's) */
  }
  .canvas {
    position: relative;
    flex: none;
    /* centred while smaller than the frame; once larger, the margins are nothing and it scrolls edge to edge */
    margin: auto;
  }
  svg {
    position: absolute;
    inset: 0;
  }
  /* a lit tag's ties */
  line {
    stroke: var(--accent);
    stroke-width: 1.4;
    stroke-opacity: 0.55;
  }
  /* (many tags share the wheel: their washes lighter than a piece's few) */
  .cluster {
    opacity: 0.6;
    transition: opacity 200ms ease;
  }
  .cluster.off {
    opacity: 0.12;
  }
  /* tags: the cloud's landmarks — bold, in their colour, glowing a little */
  .tagnode {
    position: absolute;
    z-index: 2;
    transform: translate(-50%, -50%);
    padding: 0.25em 0.75em;
    border-radius: var(--radius-pill);
    border: 1.5px solid var(--hue);
    background: color-mix(in oklab, var(--hue) 34%, var(--surface));
    color: var(--text);
    box-shadow: 0 0 12px color-mix(in oklab, var(--hue) 45%, transparent);
    font-family: var(--font-ui);
    font-weight: 800;
    white-space: nowrap;
    cursor: pointer;
    transition: opacity 160ms ease;
  }
  .tagnode.on {
    background: var(--hue);
    color: var(--ink-on-note);
  }
  .tagnode.genre {
    z-index: 3;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border-width: 2px;
    background: color-mix(in oklab, var(--hue) 55%, var(--surface));
    box-shadow:
      0 0 24px color-mix(in oklab, var(--hue) 65%, transparent),
      0 0 0 4px color-mix(in oklab, var(--hue) 20%, transparent);
  }
  /* layered across the whole cloud (a piece makes no layer of its own: no z-index, no transform — it's
     centred by its margins): every wheel at the back, the tags' words over the wheels, every title on top */
  .piece {
    -webkit-touch-callout: none;
    user-select: none;
    position: absolute;
    transition: opacity 160ms ease;
  }
  .piece .grow {
    z-index: 1;
  }
  .piece .title {
    z-index: 3;
  }
  .piece.peeking .grow {
    z-index: 4;
  }
  .piece.peeking .title {
    z-index: 5;
  }
  /* its wheel, growing behind its title from the middle */
  .piece .grow {
    position: absolute;
    inset: 0;
    display: flex;
    justify-content: center;
    transform-origin: 50% 50%;
  }
  /* its title, a pill: in the middle while it's only that, low on the wheel once grown (its facts below it) */
  .piece .title {
    position: absolute;
    left: 50%;
    transform: translate(-50%, -50%);
    padding: 0.15em 0.65em;
    border-radius: var(--radius-pill);
    border: 1px solid var(--line);
    background: color-mix(in oklab, var(--surface) 90%, transparent);
    color: var(--text);
    font-family: var(--font-ui);
    font-weight: 700;
    line-height: 1.3;
    white-space: nowrap;
  }
  /* a folded cell beside the wheel: its rim in its colour, its name and its count */
  .satellite {
    position: absolute;
    z-index: 2;
    transform: translate(-50%, -50%);
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.1em;
    border-radius: 50%;
    border-style: solid;
    border-color: var(--hue);
    background: var(--wheel-disc);
    color: var(--text);
    font-family: var(--font-ui);
    font-weight: 800;
    text-align: center;
    line-height: 1.1;
    cursor: pointer;
  }
  .satellite .name {
    max-width: 82%;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
  .satellite .count {
    color: var(--accent);
  }
  .satellite:hover,
  .satellite:focus-visible {
    border-color: var(--accent);
    outline: none;
  }
  .piece .dot {
    position: absolute;
    left: 50%;
    top: 50%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
    border-radius: 50%;
    background: var(--text-muted);
  }
  .piece.current .dot {
    background: var(--accent);
  }
  .piece.current .title {
    border-color: var(--accent);
  }
  .piece:focus-visible .title {
    outline: 2px solid var(--accent);
    outline-offset: 1px;
  }

  .dim {
    opacity: 0.22;
  }
  .zoom {
    position: absolute;
    z-index: 10; /* (above the cloud's words and pieces, which stack up to 4) */
    right: 8px;
    bottom: 8px;
    display: flex;
    gap: 4px;
  }
  .zoom button {
    min-width: 34px;
    height: 34px;
    border-radius: 17px;
    border: 1px solid var(--line);
    background: var(--code-bg);
    color: var(--text);
    font: 700 14px var(--font-ui);
    cursor: pointer;
  }
  /* the library wheel: its rim the genres, a disc within */
  .ring {
    position: absolute;
    inset: 0;
    pointer-events: none;
  }
  .seg {
    opacity: 0.9;
    transition: opacity 200ms ease;
  }
  .seg.dim {
    opacity: 0.25;
  }
  /* the tutorial's thread: its tiers, in order */
  .thread {
    fill: none;
    stroke: var(--text-muted);
    stroke-width: 1.5;
    stroke-opacity: 0.45;
    stroke-dasharray: 2 4;
  }
  .segname {
    font-family: var(--font-ui);
    font-weight: 800;
    letter-spacing: 0.12em;
    fill: var(--ink-on-note);
  }
  .segtap {
    position: absolute;
    transform: translate(-50%, -50%);
    border-radius: 999px;
    z-index: 1;
  }
  .segtap:focus-visible {
    outline: 2px solid var(--accent);
  }
  .tagnode:not(.genre).on {
    opacity: 1;
    background: var(--hue);
    color: var(--ink-on-note);
  }
  /* the inner tags: cores of their clusters — bold words on a wash of their colour */
  .tagnode:not(.genre) {
    border-color: transparent;
    background: color-mix(in oklab, var(--hue) 30%, var(--bg));
    color: color-mix(in oklab, var(--hue) 35%, var(--text));
    font-weight: 800;
    opacity: 1;
    box-shadow: 0 0 14px color-mix(in oklab, var(--hue) 35%, transparent);
  }
  /* a lens's own layer, over the whole canvas */
  .lens {
    position: absolute;
    inset: 0;
  }
  .lens[hidden] {
    display: none;
  }
  /* the style map: its frame, the axes' ends, its ties, its nodes and their names */
  svg.map {
    overflow: visible;
    pointer-events: none;
  }
  .mapframe {
    fill: none;
    stroke: var(--line);
  }
  .end {
    fill: var(--text-muted);
    font: 11px var(--font-ui);
  }
  .end.right {
    text-anchor: end;
  }
  rect.area {
    fill: var(--accent);
    fill-opacity: 0.08;
    stroke: var(--accent);
    stroke-opacity: 0.35;
    stroke-dasharray: 3 2;
  }
  rect.blend {
    fill: var(--accent);
    fill-opacity: 0.03;
    stroke: none;
  }
  line.tie {
    stroke: var(--line);
    stroke-width: 1;
    stroke-opacity: 1;
  }
  circle.frag {
    fill: var(--c, var(--text-muted));
    cursor: pointer;
    pointer-events: auto;
    transition: opacity 200ms;
  }
  circle.frag.loose {
    fill: none;
    stroke: var(--c, var(--text-muted));
    stroke-width: 2;
  }
  circle.frag.own {
    stroke: var(--accent);
    stroke-width: 3;
  }
  circle.frag.dim {
    opacity: 0.12;
    pointer-events: none;
  }
  circle.frag.selected,
  circle.frag:focus-visible {
    outline: none;
    stroke: var(--accent);
    stroke-width: 3;
  }
  circle.meeting {
    fill: none;
    stroke: var(--text);
  }
  circle.style {
    fill: none;
    stroke: var(--accent);
    stroke-width: 2;
    stroke-dasharray: 3 2;
  }
  .name {
    fill: var(--text);
    font: 600 11px var(--font-ui);
    text-anchor: middle;
    paint-order: stroke;
    stroke: var(--bg);
    stroke-width: 3px;
  }
  .name.landmark {
    fill: var(--accent);
    font-size: 12px;
    font-weight: 800;
  }
  /* the view's own canvas: no frame, the whole view, behind the controls */
  .frame.bare {
    position: absolute;
    inset: 0;
    min-height: 0;
    border: 0;
    border-radius: 0;
    background: transparent;
  }
  .tagnode:not(.genre) {
    z-index: 2;
  }
  /* (another tag lit: the inner words step back too) */
  .tagnode.dim {
    opacity: 0.22;
  }
</style>
