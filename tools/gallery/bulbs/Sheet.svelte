<script lang="ts">
  /**
   * A meter's own cells, drawn as nodes or carried by its wheel (#597, #701 item 3; decisions 021 and 069): the real Graph on pieces
   * whose bar is `from bar`, each option a column. `today` is the app's graph; `text` takes out the bar's text cell (`bar_meter`: its
   * beats and pulses are what the wheel draws, its hub says 4/bar); `text+attributes` also takes out the cells only the meter's
   * `swing=` and `bend=` read, drawn as a bulb on its wheel: a mock-up's overlay over the gap, not the app's (the wheel has no bulbs
   * yet). `node tools/gallery.mjs bulbs`; the numbers over the library are `tools/probe/bulbs.test.ts`'s (docs/notes/701-bulbs.md).
   */
  import { onMount } from 'svelte';
  import { liveAt } from '../../../src/layout/live';
  import Graph from '../../../src/ui/Graph.svelte';
  import { buildGraph } from '../../../src/layout/drawn';
  import { EXAMPLES } from '@yggi/cells';
  import { pieceOf } from '../pieces';
  import { madeUpSound } from '../sound';
  import { OPTIONS, without, type Option } from './model';

  const PIECES = ['patchbay', 'swing', 'twelve', 'funk'] as const;
  const only = new URLSearchParams(location.search).get('only')?.split(',').filter(Boolean) ?? [];
  const frames = PIECES.filter((k) => !only.length || only.includes(k)).flatMap((key) => {
    const p = pieceOf(key, EXAMPLES[key].source, 3);
    if (!p) throw new Error(`${key} does not compile`);
    const whole = buildGraph(p.program);
    // (each twice: the whole graph, and the bar's cluster at 3×, where a bulb can be judged)
    return OPTIONS.flatMap((option) =>
      [1, 3].map((zoom) => {
        const { model, removed } = without(whole, option);
        return { key: `${key}-${option}${zoom > 1 ? '-close' : ''}`, piece: key, option, zoom, p, model, removed, nodes: model.nodes.filter((n) => !n.petalOf).length };
      }),
    );
  });
  const nothing = () => {};
  /** The unzoomed frame of a piece and option, where the bar is measured. */
  const baseOf = (f: { piece: string; option: string }) => `${f.piece}-${f.option}`;

  // ---- the bulb: where the meter's wheel is, in the frame's pixels, every frame (a mock-up's overlay)
  type Wheel = { x: number; y: number; r: number };
  let wheels = $state<Record<string, Wheel | null>>({});
  let figures: Record<string, HTMLElement> = {};
  onMount(() => {
    let raf = 0;
    const loop = () => {
      for (const f of frames.filter((x) => x.zoom === 1)) {
        const el = figures[f.key]?.querySelector('.svelte-flow__node[data-id="cell:bar"]');
        if (!el) continue;
        const at = figures[f.key]!.getBoundingClientRect();
        const r = el.getBoundingClientRect();
        wheels[f.key] = { x: r.left - at.left + r.width / 2, y: r.top - at.top + r.height / 2, r: r.width / 2 };
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  });
  /** A bulb at an angle (turns from the top) round the wheel, its stalk from the swing ring, its name inside. */
  const bulbAt = (w: Wheel, turn: number, k: number) => {
    const a = (turn + k * 0.11 - 0.25) * 2 * Math.PI;
    const pt = (r: number) => ({ x: w.x + r * Math.cos(a), y: w.y + r * Math.sin(a) });
    return { from: pt(w.r * 0.55), at: pt(w.r + 12), r: Math.max(9, w.r * 0.2) };
  };
  const FIRST_SPLIT = 0.17; // (8n at 2/3 of the first of four pairs: .25 × 2/3; 16n at .58 of eight, .125 × .58: near it)
</script>

<main>
  {#each frames as f (f.key)}
    <figure data-kind={f.key}>
      <figcaption>
        <b>{f.option}</b> · {f.piece}{f.zoom > 1 ? ' · the bar at 3×' : ''} · {f.nodes} nodes
        <span>{f.removed.length ? `without ${f.removed.map((n) => `&${n}`).join(', ')}` : 'as the app draws it'}</span>
      </figcaption>
      <div class="frame" bind:this={figures[f.key]}>
        <div
          class="zoomer"
          style:transform={f.zoom > 1 && wheels[baseOf(f)] ? `scale(${f.zoom})` : undefined}
          style:transform-origin={wheels[baseOf(f)] ? `${wheels[baseOf(f)]!.x}px ${wheels[baseOf(f)]!.y}px` : undefined}
        >
          <Graph
            model={f.model}
            program={f.p.program}
            muted={new Set()}
            routed={f.p.routed}
            heads={liveAt(f.p.program, f.p.shifts, new Set(), 0)}
            transport="stopped"
            shifts={f.p.shifts}
            ontoggle={nothing}
            onturn={nothing}
            onshowcode={nothing}
            source={f.p.source}
            sound={madeUpSound(() => false)}
            onedit={nothing}
            onadd={nothing}
            onrename={nothing}
            onfree={nothing}
            focus={null}
            opened={1}
          />
          {#if f.option === 'text+attributes' && wheels[baseOf(f)]}
            <svg class="overlay">
              {#each f.removed.filter((n) => n !== 'bar_meter') as name, k (name)}
                {@const b = bulbAt(wheels[baseOf(f)]!, FIRST_SPLIT, k)}
                <line x1={b.from.x} y1={b.from.y} x2={b.at.x} y2={b.at.y} stroke="var(--accent)" stroke-width="1.2" />
                <circle cx={b.at.x} cy={b.at.y} r={b.r} fill="var(--wheel-disc)" stroke="var(--accent)" stroke-width="1.6" />
                <text x={b.at.x} y={b.at.y} class="bulb">{name}</text>
              {/each}
            </svg>
          {/if}
        </div>
      </div>
    </figure>
  {/each}
</main>

<style>
  :global(body) {
    margin: 0;
    background: var(--bg);
    color: var(--text);
  }
  main {
    padding: 16px;
    display: grid;
    grid-template-columns: repeat(3, auto);
    justify-content: start;
    gap: 16px;
    font-family: var(--font-ui);
  }
  figure {
    margin: 0;
  }
  figcaption {
    font: 12px var(--font-ui);
    color: var(--text-muted);
    padding: 0 0 6px;
  }
  figcaption b {
    color: var(--accent);
  }
  .frame {
    position: relative;
    width: 640px;
    height: 600px;
    background: var(--bg);
    border: 1px solid var(--line);
    border-radius: var(--radius);
    overflow: hidden;
  }
  .zoomer {
    position: absolute;
    inset: 0;
  }
  .overlay {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
  }
  .bulb {
    fill: var(--text);
    font: 700 8px var(--font-code);
    text-anchor: middle;
    dominant-baseline: central;
  }
</style>
