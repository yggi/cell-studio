<script lang="ts">
  /**
   * The meter's wheel with bulb room (#597, #701 item 3; docs/notes/701-bulbs.md): a detail mock-up of where the meter's own cells
   * would sit on it, three ways, at the real wheel's size (148 px) shown at 2.5×. The wheel is `MeterMock` (the wheel the piece
   * would have, from its compiled meter); the bulbs are an overlay at the wheel's own coordinates, so a number here is a pixel of
   * the app. A bulb is its cell: the share cell `&swing` a disc with the pair it leans (the swing ring's own long and short arc),
   * the meter's text `&bar_meter` a chip with its text, any other (`&lean`) a plain disc named.
   *
   * - **A · at its place**: a bulb sits where its cell's value is on the wheel (the swing at the first pair's split, the text at
   *   the bar's start), a stalk to the rim. Room all round: 38 px past the rim.
   * - **B · docked below**: the bulbs hang in a row under the wheel, stalks to the rim; the wheel's room is one side, 38 px.
   * - **C · on the rim**: a bulb is a dot on the beats' arc at its place, named beside it; 12 px of room, and the cell opens from the dot.
   *
   * `node tools/gallery.mjs bulb-detail`.
   */
  import MeterMock from '../wheels/MeterMock.svelte';
  import { compilePiece } from '../../../src/compile';
  import { leansOf } from '../../../src/layout/meters';
  import { meterWheel } from '../../../src/layout/meterwheel';
  import { EXAMPLES, type ExampleKey } from '@yggi/cells';

  const R = 73;
  const P = 64;
  const S = 2 * P + 148;
  const C = P + 74;
  const rad = (t: number) => (t - 0.25) * 2 * Math.PI;
  const at = (r: number, t: number) => ({ x: C + r * Math.cos(rad(t)), y: C + r * Math.sin(rad(t)) });

  type Bulb = { name: string; kind: 'swing' | 'text' | 'plain'; text: string; turn: number; share?: number };
  const piece = (key: ExampleKey, extra: { name: string; text: string }[] = []) => {
    const r = compilePiece(EXAMPLES[key].source);
    if (!r.ok) throw new Error(`${key} does not compile`);
    const c = r.cells.get('bar')!;
    const m = c.meter!;
    const sw = leansOf(m)[0];
    const wheel = meterWheel(r, 'bar')!;
    // (the meter's own text, as written: `4/4`, `2+2+3`; a hand-written meter, twelve's, has none)
    const written = r.cells.get('bar_meter')?.text;
    const bulbs: Bulb[] = typeof written === 'string' ? [{ name: 'bar_meter', kind: 'text', text: written, turn: 0.955 }] : [];
    if (wheel.swing) bulbs.push({ name: 'swing', kind: 'swing', text: sw!.share.toFixed(2), turn: wheel.swing.pairs[0]!.split, share: sw!.share });
    for (const e of extra) bulbs.push({ name: e.name, kind: 'plain', text: e.text, turn: 0.62 });
    return {
      key,
      mock: {
        beats: m.beats as number[],
        levels: m.levels as number[],
        unit: m.unit,
        swing: sw ? { whole: sw.whole, share: sw.share } : null,
        bpm: Math.round(((r.clocks.get('bar')?.perSecond ?? 0) * 60) / c.beat),
      },
      bulbs,
    };
  };
  const PIECES = [piece('swing'), piece('funk'), piece('aksak'), piece('twelve', [{ name: 'lean', text: '' }])];
  const VARIANTS = ['A · at its place', 'B · docked below', 'C · on the rim'] as const;
  const only = new URLSearchParams(location.search).get('only')?.split(',').filter(Boolean) ?? [];
  const pieces = PIECES.filter((p) => !only.length || only.includes(p.key));

  /** Where each bulb sits in a variant: its turn and its distance past the rim. */
  const placed = (v: number, bulbs: Bulb[]) =>
    bulbs.map((b, i) => {
      if (v === 0) return { b, turn: b.kind === 'plain' ? 0.5 : b.turn, dist: 24 };
      if (v === 1) return { b, turn: 0.5 + (i - (bulbs.length - 1) / 2) * 0.085, dist: 26 };
      return { b, turn: b.kind === 'plain' ? 0.5 : b.turn, dist: 5 };
    });
  const RB = 11;
</script>

<main>
  {#each pieces as p (p.key)}
    {#each VARIANTS as name, v (name)}
      {#each p.key === 'swing' ? [null, 0.3] : [null] as turn (turn)}
        <figure data-kind="{p.key}-{'abc'[v]}{turn === null ? '' : '-running'}">
          <figcaption><b>{name}</b> · {p.key}{turn === null ? '' : ' · running'}</figcaption>
          <div class="zoom">
            <div class="wheel" style:left="{P}px" style:top="{P}px"><MeterMock {...p.mock} {turn} bar={turn === null ? 0 : 3} /></div>
            <svg width={S} height={S} viewBox="0 0 {S} {S}">
              {#each placed(v, p.bulbs) as { b, turn: t, dist } (b.name)}
                {@const rim = at(R, t)}
                {@const c = at(R + dist, t)}
                {#if v === 2}
                  <circle cx={rim.x} cy={rim.y} r="4.6" fill="var(--wheel-disc)" stroke="var(--accent)" stroke-width="1.4" />
                  {@const l = at(R + 15, t)}
                  <text class="name" x={l.x} y={l.y}>{b.kind === 'text' ? b.text : '&' + b.name}</text>
                {:else}
                  <line x1={rim.x} y1={rim.y} x2={c.x} y2={c.y} stroke="var(--text-faint)" stroke-width="1" />
                  {#if b.kind === 'text'}
                    {@const w = 8 + 4.2 * b.text.length}
                    <rect x={c.x - w / 2} y={c.y - 7} width={w} height="14" rx="4" fill="var(--wheel-disc)" stroke="var(--accent)" stroke-width="1.3" />
                    <text class="in" x={c.x} y={c.y}>{b.text}</text>
                    <text class="name" x={c.x} y={c.y + 13}>&{b.name}</text>
                  {:else}
                    <circle cx={c.x} cy={c.y} r={RB} fill="var(--wheel-disc)" stroke="var(--accent)" stroke-width="1.3" />
                    {#if b.kind === 'swing'}
                      {@const s = b.share!}
                      {@const arc = (a0: number, a1: number, r: number) => {
                        const p0 = [c.x + r * Math.cos(rad(a0)), c.y + r * Math.sin(rad(a0))];
                        const p1 = [c.x + r * Math.cos(rad(a1)), c.y + r * Math.sin(rad(a1))];
                        return `M${p0[0]} ${p0[1]}A${r} ${r} 0 ${a1 - a0 > 0.5 ? 1 : 0} 1 ${p1[0]} ${p1[1]}`;
                      }}
                      <path d={arc(0.015, s - 0.015, 8)} fill="none" stroke="var(--meter-0)" stroke-width="2.4" opacity="0.9" />
                      <path d={arc(s + 0.015, 0.985, 8)} fill="none" stroke="var(--meter-0)" stroke-width="2.4" opacity="0.32" />
                      <text class="in" x={c.x} y={c.y}>{b.text}</text>
                    {/if}
                    <text class="name" x={c.x} y={c.y + RB + 6}>&{b.name}</text>
                  {/if}
                {/if}
              {/each}
            </svg>
          </div>
        </figure>
      {/each}
    {/each}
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
    grid-template-columns: repeat(6, auto);
    justify-content: start;
    gap: 12px;
    font-family: var(--font-ui);
  }
  figure {
    margin: 0;
  }
  figcaption {
    font: 12px var(--font-ui);
    color: var(--text-muted);
    padding: 0 0 4px;
  }
  figcaption b {
    color: var(--accent);
  }
  .zoom {
    position: relative;
    width: 276px;
    height: 276px;
    zoom: 1.1;
  }
  .wheel,
  svg {
    position: absolute;
  }
  svg {
    left: 0;
    top: 0;
    pointer-events: none;
  }
  text {
    text-anchor: middle;
    dominant-baseline: central;
    font-family: var(--font-code);
  }
  .in {
    font-size: 6.4px;
    font-weight: 700;
    fill: var(--text);
  }
  .name {
    font-size: 5.4px;
    fill: var(--text-muted);
  }
</style>
