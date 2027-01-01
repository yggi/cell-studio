<script lang="ts">
  /**
   * A wheel that doesn't spin: a spectral waterfall, for a voice, a mix or the
   * sound card. Left channel on the left half, right on the right; 20 Hz meets
   * at the bottom, 20 kHz at the top; the newest frame at the hub, flowing
   * outward. Colour is frequency (red → violet), brightness is level.
   * At rest it shows the profile (the partials it would make); pressing play
   * clears it, and live frames fill it from the hub.
   */
  import { onDestroy, onMount } from 'svelte';
  import { DEVICE_DPR, dprAt } from './rungs';
  import { getGraphContext, hearing } from './context';
  import { bandFreq, bandsFromFFT, hslToRgb, restingProfile, wheelLUT } from '../layout/spectrum';
  import { DEFAULT_FREQ, gridName, positionOf } from '@yggi/cells/inspect';
  import { DOUGH_SOURCES, noteName } from '@yggi/cells/library';
  import { gridOf } from '../layout/show';
  import { paletteHsl } from './palette';
  import { onFrames } from '@yggi/cell-ui/web';
  import { onScreen } from './kit/attach';
  import { timed } from '../audio/stats';
  import { fitFont, hubMax } from '../layout/dial';
  import { wheelGeometry } from '../layout/wheel';

  /** hub: what the hub says; without it, the note a voice sounds now (at rest, its pitch 0). */
  let { name, size = 120, hub: fixed = null }: { name: string; size?: number; hub?: { big: string; small: string } | null } = $props();
  const ctx = getGraphContext();

  const BANDS = 120; // a semitone each, C0 … B9
  const FRAMES = 18;
  // (the wheel is a soft field of colour: 1.5 × the layout size is plenty, and 3/4 the pixels of 2 ×)
  // (and 1 from the ladder's rung 2: rungs.ts; the effect below paints it again when px changes)
  const FULL = Math.min(1.5, DEVICE_DPR);
  let scale = $state(FULL);
  // The canvas is drawn at the size it is seen: the graph's zoom shrinks a wheel to a few dozen pixels, and
  // painting (and analysing) the full size for that is wasted. `seen` is on-screen size / layout size,
  // measured twice a second; the canvas steps by 16 px so a pinch doesn't rebuild the lookup each frame.
  let seen = $state(1);
  const px = $derived(Math.max(32, Math.min(Math.round(size * scale), Math.ceil((size * seen * scale) / 16) * 16)));
  // (the one wheel geometry, layout/wheel.ts, in the canvas's pixels)
  const geo = $derived(wheelGeometry(size));
  const lut = $derived(wheelLUT(px, (geo.rInner / size) * px, (geo.rOuter / size) * px, BANDS, FRAMES));

  // history[side][frame][band], frame 0 newest
  const history = new Float32Array(2 * FRAMES * BANDS);
  // each band is sound in the palette (ui/palette.ts): the colour of its note on the grid it follows, dark → bright by
  // level. A voice: its notes' grid, from its pitch 0. A mix or the sound card: by the owner's rule (heardGrid), the grid
  // all its voices are on, from C4 (on the usual grid C red); voices in several grids: neutral, unless its show= names one.
  const LEVELS = 64;
  const cell = $derived(ctx.program.cells.get(name));
  const palette = $derived.by(() => {
    const out = new Uint8ClampedArray(BANDS * LEVELS * 3);
    const grid = gridOf(ctx.program, name);
    const base = cell?.voice && cell.freq > 0 ? cell.freq : DEFAULT_FREQ;
    for (let b = 0; b < BANDS; b++) {
      const position = grid ? positionOf(ctx.program, grid.name, 12 * Math.log2(bandFreq(b, BANDS) / base)) : null;
      for (let i = 0; i < LEVELS; i++) {
        const loud = Math.pow(i / (LEVELS - 1), 0.6); // lift quiet partials
        const [h, s, l] = paletteHsl('audio', { position, loud }, grid);
        out.set(hslToRgb(h, s / 100, l / 100), (b * LEVELS + i) * 3);
      }
    }
    return out;
  });

  // the hub: the note sounding now (at rest, the voice's pitch 0); noise just says what it is
  const noise = $derived.by(() => {
    const src = cell?.params.s;
    const kind = src === undefined ? null : DOUGH_SOURCES[String(src)];
    return kind === 'white' || kind === 'pink' || kind === 'brown' ? kind : null;
  });
  let sounding = $state<number | null>(null);
  // on a grid other than 12 to the octave: the position on it, and the nearest 12-tone note in cents
  const onGrid = $derived(!fixed && !noise && cell?.voice ? gridName(ctx.program, name, sounding ?? cell.freq) : null);
  const hub = $derived(fixed ? fixed.big : (noise ?? (onGrid ? String(onGrid.position) : noteName(sounding ?? cell?.freq ?? 0))));
  const small = $derived(fixed?.small ?? (onGrid ? `${onGrid.nearest} ${onGrid.cents >= 0 ? '+' : '−'}${Math.abs(onGrid.cents)}¢` : ''));
  // the hub's text fits the hub, or is left out; its second line from 80 px up
  const hubWidth = $derived(2 * geo.rHub * 0.86);
  const bigFont = $derived(fitFont(hubWidth, hub.length, hubMax(size, 16)));
  const smallFont = $derived(size >= 80 && small ? fitFont(hubWidth, small.length, 10, 7) : null);
  const title = $derived(
    onGrid ? `&${onGrid.grid} ${onGrid.position} · nearest 12-tone ${onGrid.nearest}, ${onGrid.cents >= 0 ? '+' : '−'}${Math.abs(onGrid.cents)} cents` : undefined,
  );

  let canvas: HTMLCanvasElement;
  let image: ImageData | null = null;
  let stopFrames = () => {};

  function fillResting() {
    if (!ctx.program.cells.get(name)) return;
    const { left, right } = restingProfile(ctx.program, name, ctx.shifts, BANDS);
    for (let f = 0; f < FRAMES; f++) {
      history.set(left, (0 * FRAMES + f) * BANDS);
      history.set(right, (1 * FRAMES + f) * BANDS);
    }
  }

  function push(left: Float32Array, right: Float32Array) {
    for (const [side, bands] of [
      [0, left],
      [1, right],
    ] as const) {
      const base = side * FRAMES * BANDS;
      history.copyWithin(base + BANDS, base, base + (FRAMES - 1) * BANDS); // age everything one frame inward
      history.set(bands, base);
    }
  }

  function draw() {
    const g = canvas?.getContext('2d');
    if (!g) return;
    // read the reactive values once a frame, not once a pixel
    const size = px;
    const map = lut;
    const pal = palette;
    if (!image || image.width !== size) image = g.createImageData(size, size);
    const d = image.data;
    for (let i = 0; i < map.length; i++) {
      const k = map[i];
      if (k < 0) {
        d[i * 4 + 3] = 0;
        continue;
      }
      const p = ((k % BANDS) * LEVELS + Math.round(history[k] * 63)) * 3;
      d[i * 4] = pal[p];
      d[i * 4 + 1] = pal[p + 1];
      d[i * 4 + 2] = pal[p + 2];
      d[i * 4 + 3] = 255;
    }
    g.putImageData(image, 0, 0);
  }

  let wasLive = false;
  // only a wheel that can be seen does any work: off screen, in the hidden tab, or with the page in the
  // background it reads no analysis and paints nothing (dozens of wheels, each analysing its voice every
  // frame, kept the page too busy to feed the sound)
  let visible = true;
  let quiet = 0; // frames of silence in a row
  let shown = true;
  let checked = -1e9;
  function frame(t: number, _dt: number, rung: number) {
    scale = dprAt(rung, FULL);
    if (visible) timed('wheel', () => work(t));
  }
  // ~15 a second: plenty for a spectrum (fewer when the page is busy). A wheel seen small (the graph zoomed
  // out to take in a whole piece) is read less often: every read of its analysers is a Fourier transform,
  // and a few dozen pixels can't show 15 a second
  const interval = () => 66 * (size * seen < 56 ? 3 : size * seen < 90 ? 2 : 1) * (quiet > FRAMES ? 2 : 1);
  function work(t: number) {
    // (in the hidden tab the box is still in view, just not shown: ask the element itself — twice a
    // second, not every frame: the question is not free)
    if (t - checked > 500) {
      checked = t;
      const el = canvas as HTMLCanvasElement & { checkVisibility?: (o?: object) => boolean };
      shown = !el.checkVisibility || el.checkVisibility({ visibilityProperty: true, opacityProperty: true });
      const w = el.getBoundingClientRect().width;
      if (w > 0 && Math.abs(w / size - seen) > 0.1 * seen) seen = w / size;
    }
    if (!shown) return;
    const playing = hearing(ctx, name, fixed !== null);
    if (playing !== wasLive) {
      wasLive = playing;
      // play: start from an empty wheel; stop: back to the profile
      if (playing) (history.fill(0), (quiet = 0));
      else fillResting();
      draw();
    }
    const live = playing ? timed('wheel.read', () => ctx.sound.spectrum(name)) : null;
    sounding = playing && !fixed ? ctx.sound.note(name) : null;
    if (live) {
      const l = bandsFromFFT(live.left, live.sampleRate, BANDS);
      const r = bandsFromFFT(live.right, live.sampleRate, BANDS);
      // a wheel that has been silent for its whole history is blank already: nothing to age or paint
      if (l.some((v) => v > 0) || r.some((v) => v > 0)) quiet = 0;
      else if (quiet <= FRAMES) quiet++;
      if (quiet <= FRAMES) {
        push(l, r);
        timed('wheel.draw', draw);
      }
    }
  }

  // at rest (and whenever the voice changes), show its own partials
  // (on whether it plays, not on the live state itself: that is a new object every tick)
  const resting = $derived(!hearing(ctx, name, fixed !== null));
  $effect(() => {
    void ctx.program;
    void ctx.shifts;
    if (resting) {
      fillResting();
      draw();
    }
  });

  // (a canvas that changes size is cleared: paint it again from the history)
  $effect(() => {
    void px;
    if (canvas) draw();
  });

  onMount(() => {
    fillResting();
    draw();
    stopFrames = onFrames(frame, interval);
  });
  onDestroy(() => stopFrames());
</script>

<div class={['wheel', { resting }]} data-wheel="spectrum" style="width: {size}px; height: {size}px">
  <canvas bind:this={canvas} {@attach onScreen((v) => (visible = v))} width={px} height={px} style="width: {size}px; height: {size}px"></canvas>
  {#if bigFont}<span class="note" {title} style:font-size="{bigFont}px">
      {hub}{#if smallFont}<small style:font-size="{smallFont}px">{small}</small>{/if}
    </span>{/if}
</div>

<style>
  .wheel {
    position: relative;
    border-radius: 50%;
    background: var(--wheel-disc);
  }
  canvas {
    display: block;
  }
  /* at rest: its own partials, lifted, and a rim so the disc reads (#107) */
  .wheel.resting {
    box-shadow: inset 0 0 0 1.5px var(--wheel-tick);
  }
  .wheel.resting canvas {
    filter: var(--spectrum-rest);
  }
  .note {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    white-space: nowrap;
    font: 700 16px var(--font-ui);
    color: var(--text);
    font-variant-numeric: tabular-nums;
    pointer-events: none;
  }
  .note small {
    display: block;
    font: 500 10px var(--font-ui);
    color: var(--text-muted);
    text-align: center;
  }
</style>
