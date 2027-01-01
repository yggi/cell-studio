<script lang="ts">
  /**
   * A meter's swing in its sheet (#701), a part of its own as the cables' depths are: one slider per level it leans, over the attribute's own range, 1/2 (straight) to
   * 3/4, held to 1/2 and the triplet's 2/3 where it is let go near them. Letting go rewrites the bar's `swing=` (`setAttr`,
   * on its own line or the `from` line that gives it) and the piece goes on at the next bar line; while it is dragged the
   * value is shown and nothing is written. A share that is a cell's (`swing=8n:&lean`) says whose it is: that cell's own
   * control (its sheet) moves it, and a free one has its slider in the sheet's free values. The wheel has no handle for it.
   */
  import { attrsOf, setAttr } from '@yggi/cells/edit';
  import { DETENTS, SHARE_RANGE, settle, shareText, swingLevels, withShare } from '../../layout/swingshare';
  import CellLink from '../CellLink.svelte';
  import Section from './Section.svelte';

  let { name, source, onedit }: { name: string; source: string; onedit: (source: string) => void } = $props();

  // (its own line, or the from line that gives it: cells' attrsOf reads both, #725)
  const written = $derived(attrsOf(source, name).get('swing'));
  const levels = $derived(swingLevels(written));
  // (`swing=&swing`: the whole attribute is a cell's)
  const wholeCell = $derived(/^&([\w.-]+)$/.exec(written ?? '')?.[1] ?? null);
  /** The share being dragged, by level; none: the written one. */
  let dragging = $state<Record<number, number>>({});
  const pct = (share: number) => ((share - SHARE_RANGE.lo) / (SHARE_RANGE.hi - SHARE_RANGE.lo)) * 100;

  function release(i: number, value: number) {
    dragging = {};
    if (!levels) return;
    const share = settle(value);
    if (levels[i]!.share !== null && Math.abs(levels[i]!.share! - share) < 1e-9) return;
    onedit(setAttr(source, name, 'swing', withShare(levels, i, share)));
  }
</script>

{#if levels?.some((l) => l.share !== null || l.cell) || wholeCell}
  <Section title="Swing">
    <div class="swing" data-swing>
      {#each levels ?? [] as l, i (i)}
        <div class="level">
          <span class="k">swing {l.level}</span>
          {#if l.share !== null}
            {const at = $derived(dragging[i] ?? l.share)}
            <span class="track">
              <input
                type="range"
                min={SHARE_RANGE.lo}
                max={SHARE_RANGE.hi}
                step={SHARE_RANGE.step}
                value={at}
                aria-label="swing {l.level}: the share of each pair the first takes"
                aria-valuetext={shareText(at)}
                oninput={(e) => (dragging[i] = +e.currentTarget.value)}
                onchange={(e) => release(i, +e.currentTarget.value)}
              />
              <span class="ticks" aria-hidden="true">
                {#each [SHARE_RANGE.lo, ...DETENTS.filter((d) => d > SHARE_RANGE.lo), SHARE_RANGE.hi] as t (t)}
                  <span style:left="{pct(t)}%">{shareText(t)}</span>
                {/each}
              </span>
            </span>
            <output class="v">{shareText(at)}</output>
          {:else if l.cell}
            <span class="v">its share is <CellLink name={l.cell} />’s: its own control moves it</span>
          {:else}
            <span class="v">free: its slider is in the free values</span>
          {/if}
        </div>
      {/each}
      {#if wholeCell}
        <div class="level"><span class="k">swing</span><span class="v">set by <CellLink name={wholeCell} />: its own control moves it</span></div>
      {/if}
    </div>
  </Section>
{/if}

<style>
  .swing {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .level {
    display: grid;
    grid-template-columns: 5.2em 1fr 3.2em;
    gap: 10px;
    align-items: center;
    min-height: 44px;
    padding: 0 10px 12px;
    background: var(--code-bg);
    border-radius: 8px;
    font: 500 13.5px var(--font-code);
  }
  .k {
    color: var(--text-muted);
  }
  .v {
    color: var(--text);
    grid-column: span 1;
  }
  .level > .v:not(output) {
    grid-column: 2 / 4;
  }
  .track {
    position: relative;
    display: block;
    padding-top: 6px;
  }
  input[type='range'] {
    width: 100%;
    margin: 0;
    accent-color: var(--accent);
  }
  .ticks {
    position: absolute;
    left: 0;
    right: 0;
    top: 26px;
    font: 11px var(--font-code);
    color: var(--text-faint);
  }
  .ticks span {
    position: absolute;
    transform: translateX(-50%);
  }
  .ticks span:first-child {
    transform: none;
  }
  .ticks span:last-child {
    transform: translateX(-100%);
  }
  output {
    text-align: right;
  }
</style>
