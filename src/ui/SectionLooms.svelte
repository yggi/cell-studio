<script lang="ts">
  /**
   * The selectors as the tower layout draws them (sectionloom.ts, docs/notes/tower-strip.md): each a pill, its loom inside.
   * At its bottom the selector: a hub, its arms out to a contact a section in a flat fan, and two ports on the pill's edge
   * where the wires come in, the meter it steps on (white) and its selection. The clock comes in white and passes through along the bypass at
   * the bottom, a meter's trace as any; each section a lane of its own over the fan, the clock tinted its section's colour
   * (partColour) — a prism, one white in, its spectrum out. The outputs are bulbs along the pill's top, each wire
   * leaving straight up. Behind the cells, in the graph's coordinates.
   */
  import type { Loom } from '../layout/physics';
  import { sectionTint } from './theme';
  import { getGraphContext } from './context';
  import { beatFlash } from './edgeStyle';

  let { looms }: { looms: readonly Loom[] } = $props();
  const ctx = getGraphContext();
  // (while playing, a lane lights on its clock's beat as a meter's net does: the bypass always, a section's while its
  // section is chosen — what goes on through the selector now)
  const lit = (l: Loom) => {
    const name = (id?: string) => id?.slice('cell:'.length);
    const meter = name(l.feeds.meter);
    const flash = beatFlash(ctx.playing && meter ? ctx.heads.beatAt.get(meter) : undefined);
    const chosen = ctx.heads.cells.get(name(l.feeds.select) ?? '')?.entries;
    return (section: number) => (section < 0 || chosen?.has(section) ? flash : 0);
  };
  // (the raw clock: white; a section's: the clock tinted its section's colour)
  const tint = (section: number, n: number) => (section < 0 ? 'var(--meter-0)' : sectionTint(section, n));
  const drawn = $derived(
    looms.map((l) => {
      const n = Math.max(1, l.contacts.length);
      const strands = l.strands.map((s) => ({ id: `${l.table}:${s.bulb}:${s.to}`, section: s.section, d: s.d, colour: tint(s.section, n) }));
      // (an output a riser: where it leaves the pill's top, one bulb each — not a join, nor a strand down to a cell under it)
      const outs = new Map<string, { x: number; colour: string }>();
      for (const s of l.strands) {
        if (s.join || s.pieces[2][3] >= s.pieces[2][1]) continue;
        const x = s.pieces[2][0];
        outs.set(`${s.section}:${Math.round(x)}`, { x, colour: tint(s.section, n) });
      }
      const contacts = l.contacts.map((c, k) => ({ ...c, colour: tint(k, n) }));
      return { loom: l, id: l.table, pill: l.pill, hub: l.hub, ports: l.ports, contacts, strands, outs: [...outs].map(([k, o]) => ({ k, ...o })) };
    }),
  );
</script>

<svg class="looms" aria-hidden="true">
  {#each drawn as l (l.id)}
    {const h = $derived(l.pill.y1 - l.pill.y0)}
    {const flash = $derived(lit(l.loom))}
    <rect class="pill" x={l.pill.x0} y={l.pill.y0} width={l.pill.x1 - l.pill.x0} height={h} rx={h / 2} />
    <!-- (the ports' connectors into the hub: the meter, the selection) -->
    <path class="connector meter" d="M{l.ports.meter.x},{l.ports.meter.y} L{l.hub.x},{l.hub.y}" />
    <path class="connector" d="M{l.ports.select.x},{l.ports.select.y} L{l.hub.x},{l.hub.y}" />
    {#each l.contacts as c, k (k)}
      <path class="arm" d="M{l.hub.x},{l.hub.y} L{c.x},{c.y}" style:--trace={c.colour} />
    {/each}
    {#each l.strands as s (s.id)}
      <path class="strand" d={s.d} style:--trace={s.colour} style:--flash={flash(s.section)} />
    {/each}
    <circle class="hub" cx={l.hub.x} cy={l.hub.y} r="13" />
    {#each l.contacts as c, k (k)}
      <circle class="contact" cx={c.x} cy={c.y} r="7" style:fill={c.colour} />
    {/each}
    <circle class="port meter" cx={l.ports.meter.x} cy={l.ports.meter.y} r="5" />
    <circle class="port" cx={l.ports.select.x} cy={l.ports.select.y} r="5" />
    {#each l.outs as o (o.k)}
      <circle class="out" cx={o.x} cy={l.pill.y0} r="6" style:fill={o.colour} />
    {/each}
  {/each}
</svg>

<style>
  .looms {
    position: absolute;
    left: 0;
    top: 0;
    width: 1px;
    height: 1px;
    overflow: visible;
    pointer-events: none;
  }
  .pill {
    fill: var(--wheel-disc);
    stroke: var(--wheel-tick);
    stroke-width: 1.5;
  }
  path {
    fill: none;
    stroke-linejoin: round;
    stroke-linecap: round;
  }
  /* (a meter's trace, as MeterEdge draws one: edges.css .meter-trace) */
  .strand {
    stroke: var(--trace);
    stroke-width: calc(var(--edge-trace-w) + var(--edge-trace-flash-w) * var(--flash, 0));
    stroke-opacity: calc(var(--edge-trace-rest) + var(--edge-trace-flash) * var(--flash, 0));
  }
  .arm {
    stroke: var(--trace);
    stroke-width: 2;
    stroke-opacity: 0.7;
  }
  .connector {
    stroke: var(--wheel-tick);
    stroke-width: 2;
  }
  .connector.meter {
    stroke: var(--meter-0);
  }
  .hub {
    fill: var(--wheel-disc);
    stroke: var(--wheel-tick);
    stroke-width: 2;
  }
  .contact,
  .out {
    stroke: var(--wheel-disc);
    stroke-width: 2;
  }
  .port {
    fill: var(--wheel-tick);
    stroke: var(--wheel-disc);
    stroke-width: 2;
  }
  .port.meter {
    fill: var(--meter-0);
  }
</style>
