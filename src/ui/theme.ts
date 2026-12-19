import { maxChroma, oklchRgb, pitchLight } from '@yggi/cell-ui/dsp';
import { JUNCTION, METER, MIX, QUIET, VOICE } from '../layout/miniature';
/**
 * The theme, for colours computed in code (SVG fill attributes can't read CSS
 * variables). Mirrors the note settings in app.css: change both together.
 */
/** A meter's colour (the ring its cells wear): the first is the accent; four, then round again (app.css: --meter-*). */
export const meterColour = (i: number) => `var(--meter-${((i % 4) + 4) % 4})`;

/** A miniature's node, painted (MiniGraph, tools/graphs.mjs): its fill, and whether it's drawn as a ring (a voice, a mix). */
export function miniPaint(colour: number): { fill: string; ring: boolean } {
  if (colour === VOICE) return { fill: 'var(--text)', ring: true };
  if (colour === MIX) return { fill: 'var(--accent)', ring: true };
  if (colour === METER) return { fill: 'color-mix(in oklab, var(--accent) 45%, var(--wheel-ref))', ring: false };
  if (colour === QUIET) return { fill: 'var(--wheel-ref)', ring: false };
  if (colour === JUNCTION) return { fill: 'var(--edge)', ring: false };
  return { fill: noteColour(colour), ring: false };
}

/** How much OKLCH lightness a dim note (a default, a locked step) gives up. */
const DIM = 0.12;

/** How much an octave away from the natural range mutes a sound's colour (its saturation, × this; the palette's audio band). */
export const octaveMute = (octave: number) => (octave === 0 ? 1 : 0.6 - 0.1 * (Math.abs(octave) - 1));

/**
 * A note's colour as rgb, 0 … 255: the hub's pitch-colour contract, version 2 (cell-ui's `dsp`), its hue in degrees
 * round the OKLCH wheel (30 a semitone, C at 0), its lightness its octave's alone, its chroma the most vivid sRGB shows.
 */
const noteRgb = (hue: number, dim = false, octave = 0): [number, number, number] => {
  const L = pitchLight(Math.round(octave)) - (dim ? DIM : 0);
  return oklchRgb(L, maxChroma(L, hue), hue);
};

/** rgb (0 … 255) as hue, saturation and lightness (s, l in %). */
function rgbHsl([r, g, b]: readonly number[]): [number, number, number] {
  const [R, G, B] = [r! / 255, g! / 255, b! / 255];
  const max = Math.max(R, G, B);
  const min = Math.min(R, G, B);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, +(l * 100).toFixed(1)];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h = max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [+(h * 60).toFixed(1), +(s * 100).toFixed(1), +(l * 100).toFixed(1)];
}

/** A note's colour as hue, saturation and lightness (s, l in %): noteRgb's, for the palette (palette.ts) and canvases. */
export const noteHsl = (hue: number, dim = false, octave = 0): [number, number, number] => rgbHsl(noteRgb(hue, dim, octave));

/**
 * A note's colour, as `#rrggbb`: noteRgb's, the hub's v2. In the natural range (0 … 12, C4 to C5: octave 0) its
 * lightness the contract's 0.72; an octave away, lighter above, darker below. (dim: a darker one, for defaults and
 * locked steps.)
 */
/**
 * A selector's part k of n, by its place round the colour wheel: its barrel's ring (show=matrix) and, on a table of
 * sections, the section's bulb (decisions 016, 044), so a part is the same colour on both.
 */
export const partColour = (k: number, n: number) => (n <= 1 ? UNIT : noteColour((k / n) * 360));

/**
 * One value, nothing to tell apart (app.css --unit): white, all colours. Colours appear where things have to be told
 * apart: a table whose every step is one value (a drum pattern on 0), a selector of one part, a piece's only voice.
 */
export const UNIT = 'var(--unit)';
/** UNIT as rgb, for a canvas (app.css --unit: change both together). */
export const UNIT_RGB = [212, 215, 224] as const;

/** A selector's clock tinted its part k of n (SectionLooms' strands, the selection's bus): the white clock through a prism. */
export const sectionTint = (k: number, n: number) => (n <= 1 ? UNIT : `color-mix(in oklab, ${partColour(k, n)} 65%, var(--meter-0))`);

/** A colour's hue, saturation and lightness (s, l in %) as rgb, 0 … 255: for a canvas that mixes its own. */
export function hslRgb(h: number, s: number, l: number): [number, number, number] {
  const f = (n: number) => {
    const k = (n + h / 30) % 12;
    return Math.round(255 * (l / 100 - (s / 100) * Math.min(l / 100, 1 - l / 100) * Math.max(-1, Math.min(k - 3, 9 - k, 1))));
  };
  return [f(0), f(8), f(4)];
}

/** A pitch class's colour lit up (the tower layout's sky, a band where a spire sounds): the hub's v2 an octave up, brighter. */
export const litRgb = (hue: number) => noteRgb(hue, false, 1);

/** sectionTint as rgb (oklab's mix approximated in rgb), for a canvas: a section's colour on the tower layout's strip. */
export const sectionTintRgb = (k: number, n: number): readonly [number, number, number] => {
  if (n <= 1) return UNIT_RGB;
  const [r, g, b] = hslRgb(...noteHsl((k / n) * 360));
  const mix = (v: number, w: number) => Math.round(0.65 * v + 0.35 * w);
  return [mix(r, CLOCK_RGB[0]), mix(g, CLOCK_RGB[1]), mix(b, CLOCK_RGB[2])];
};

/** The clock's white (app.css --clock) as rgb: change both together. */
const CLOCK_RGB = [246, 247, 251] as const;

/** A scope's channel k: the chromatic colour of its place in the scope's braid (ScopeView), worn by what it watches. */
export const channelColour = (k: number) => noteColour((((k % 12) + 12) % 12) * 30);

/** A fragment's facet (#624): a note's hue, the facets spread evenly round the circle in the order `facets` lists them. */
export const facetColour = (facet: string, facets: readonly string[]) => noteColour((Math.max(0, facets.indexOf(facet)) / Math.max(1, facets.length)) * 360);

export const noteColour = (hue: number, dim = false, octave = 0) =>
  `#${noteRgb(hue, dim, octave)
    .map((c) => c.toString(16).padStart(2, '0'))
    .join('')}`;

/**
 * The palette's neutral (palette.ts): one hue for what has a level but no pitch (an envelope, a gain, a filter), and for
 * sound that hears several grids. Hue and saturation are the edge's at rest (app.css --edge, #5f6576: hsl 224 11% 42%);
 * its lightness is the level, from just above the edge at rest (0: 3:1 against --bg, palette.test.ts checks it) to
 * near the ink (1: --text).
 */
export const LEVEL = { hue: 224, s: 11, l0: 46, l1: 86 } as const;

/** Sound in the palette (palette.ts), as the spectrum wheels draw it: saturation in the natural range (%), and the
 * lightness (%) from silence to full — dark when quiet, as bright as it is loud. */
export const SOUND = { s: 90, l0: 6, l1: 56, lo: 3, hi: 85, octave: 6 } as const;

/**
 * What an edge carries, drawn as it travels (EdgePayload.svelte, docs/notes/edge-styles.md §2): the one speed every
 * payload moves at (px a second), and how often it is redrawn (a second). A wave's height (px either side, silent … loud),
 * its length (px: C4, and the range; no shorter than 9 px, about three frames' travel, so it reads as moving along the
 * flow, not back or shimmering), in how many phases a cycle it is drawn, its width, and how often its loudness is read (a second). A melody's run width, a level's
 * ribbon (px, 0 … 1) and in how many steps a level is drawn; a note's bead and a tick's (the bar's first, the others), px;
 * the opacity of the edge's own line under it (its carrier). When it is held back for load (payloadGate.ts): over which
 * load stretch (cell-ui's frame loop: `ladder.stretch`, 1 or 2), and how long the page must keep up before it comes back (s: first, at most).
 */
export const PAYLOAD = {
  speed: 90,
  fps: 30,
  amp: [1, 5],
  wavelength: { c4: 14, min: 9, max: 28 },
  phases: 16,
  wave: 3,
  listen: 8,
  run: 5,
  ribbon: [1.5, 7],
  levels: 8,
  bead: 3.4,
  tick: [4, 2.6],
  carrier: 0.22,
  ease: { over: 1.2, hold: 5, most: 60 },
} as const;

/** A mode's colour by how bright it is (Lydian 1 … Locrian 0): show=brightness, and what a plugin draws a day's blocks with. */
export const blockColour = (light: number) => `hsl(45 ${30 + 60 * light}% ${14 + 62 * light}%)`;

/** A scope's spectrogram: a band at its note's hue, as bright as it is loud; silence the tube's black (`--scope-black`). */
const SCOPE_BLACK = '#050b08';
export const scopeBand = (hue: number, level: number) => (level > 0.01 ? `hsl(${hue} 80% ${Math.round(8 + level * 52)}%)` : SCOPE_BLACK);

/**
 * The numbers the edges are drawn with in code (the ones in CSS are app.css --edge-*): a bus's most strands, a live
 * edge's opacity, the pulse's radius by band, sound's ripple (its height and length, px), a meter's flash (how fast it
 * fades, how bright off the bar's first, how much of the tick's colour it takes).
 */
export const EDGE = {
  strands: 12,
  liveOpacity: 0.9,
  pulse: { sync: 4.5, value: 6 },
  ripple: { amp: 2.5, period: 11 },
  flash: { decay: 5, offBeat: 0.6, mix: 1.6 },
  /** An edge's label on its wire: about how wide a letter is at --edge-tag-font (px), to fit and place it. */
  tagChar: 7.6,
  /** A net's reader: its socket on the reader's rim (radius, px), and the room between it and the reader's label (px). */
  socket: 5,
  readerGap: 10,
} as const;

/**
 * The time view's colours computed in code (the rest are app.css --time-*): the scalogram's three signals added, a
 * colour each, as RGB (envelope red: breaks; change green: pitches, entries; voices blue: density, pulse); one signal
 * alone, and the waterfall, on a ramp from black through blue, magenta and orange to pale yellow.
 */
export const TIME = {
  mix: {
    envelope: [255, 40, 40],
    change: [40, 255, 40],
    voices: [60, 90, 255],
  },
  ramp: [
    [0, 0, 0],
    [30, 30, 120],
    [160, 40, 140],
    [240, 120, 40],
    [255, 250, 190],
  ],
  /** The waterfall where no note explains the sound (a drum, noise, an effect's tail); the rest in its voice's colour. */
  unowned: [170, 170, 176],
} as const;
