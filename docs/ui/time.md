# The time view

The piece as a tracker (#286): a view beside the library, the graph and the code: **Time** in the header's switch
(on a wide screen it takes the stage, the graph's pane: [decision 037](../decisions/037-one-frame.md)).

## What it shows

The view keeps apart what it **hears** in the output and what the cells **write**, and matches them both ways
(`layout/explained.ts`, [#416](https://github.com/yggi/cell-studio/issues/416)): what both have, what is heard that
nothing writes (unexplained), what is written that leaves no trace (unheard). A fully folded piece has no gaps either
way. So far two axes: levels (time scales) and moments (boundaries).

- **The tower strip** at the right (`TowerStrips.svelte`, #440): the graph's strip, on the time view's scale, one
  width with the graph's (dragged, collapsed, kept: `state/strip.svelte.ts`). The graph's x collapsed is its lanes;
  the time view's is the moment at the cursor: the structure's rows (`towerStructure`) in one wide column, each
  lighting the value it holds at the cursor, and the levels heard against them.
- **Across: time**, from the piece's start to its end, or one round of a loop (the cycle the transport's slider has;
  5 to 12: a day). A loop goes round, so its scalogram is transformed circularly (no edges, nothing veiled: the end
  runs into the start); one with chance, whose rounds differ, is listened to for three rounds (`listening` in
  `engine/time/span.ts`) and they are folded into one (`fold` in `engine/time/wavelet.ts`: each moment the mean of the
  rounds), its notes drawn every round's on the one. The playhead is a line, round the cycle while playing (a click
  plays from that place in it); while playing, the view pages on with it.
- **Up: frequency, on the tower's axis** ([multiscale](https://github.com/yggi/cells/blob/main/docs/notes/multiscale.md), `layout/tower.ts`): from the piece's
  slowest level at the bottom through the slow (below 0.5 Hz) and the pulse to the audible (from 20 Hz) and the sound
  card's samples (from 20 kHz) at the top. The marks read as times below 20 Hz (1 min, 1 s, 0.1 s) and as frequencies
  above (100 Hz, 1 kHz). Every layer sits at its own height:
  - **scalogram**: the notes' wavelet transform, a period as a frequency, in the slow and the pulse: which time scales
    are louder than usual, when. Three signals added as colours: *breaks* (sound against silence) red, *entries* (new
    pitches, a voice coming in) green, *density* (each voice's notes) blue; where they agree their mixture, white where
    all three do. Or one alone on a ramp: every note, breaks, density, entries, or *keys* (a pitch class not heard for
    8 s: 5 to 12's ten-minute keys). A change of section is a cone pointing down at its moment.
  - **notes**: at their pitch, a semitone high, in their voice's colour: the graph's for its out, its section's, else its
    base note's, else white (`sectionRgb`, `outTint`).
  - **voices**: the neutral zone, between the pulse and the audible, off the scale as in the graph's tower layout (#440):
    a row a voice heard (14 px), in its sections' order, its name at the left and a bar where it sounds, in its colour.
    A drum takes its kit's colour.
  - **waterfall**: the rendered sound's spectrum, in the audible (behind the notes), each band in the colour of the
    voice whose note sounds there (the notes' colours; `owners` in `engine/time/spectrogram.ts`: a note's harmonics,
    the first 32, each weighed level/k), as bright as it is loud; grey where no note explains it (a drum, noise, an
    effect's tail). The voices' colours are listed under the toolbar. Korobeiniki's A sections are red (its `pulse`
    lead), its B sections teal (`pulse50`).
  - **waveform**: the rendered sound, in the card's octave at the top.
  - **sections**: the sections the code writes (the selector's steps, `sections`), as lines with their names.
  - **heard**: boundaries heard in the scalogram (swells of the three signals at the sections' scale; with no sections,
    cones of entries), marks under the notes: white on a section, teal on a splice, orange on neither (unexplained); a
    section written where nothing is heard, a hollow mark (unheard). The share of each, in the toolbar (*moments*).
  - **splices**: a tick where a braid turns to its next spliced cell (`&tune &a &b &end …`; `engine/time/splices.ts`),
    where the output then plays: phrases written inside a braid rather than as a clock.
  - **cells**: each clocked cell's span on the tower (from its step down to its turn, `towerSpans`), a bar at the left:
    a cone or a ridge against the cell that writes it.
  - **structure**: each cell where it plays (`engine/time/structure.ts`: a line's splice tree, lap after lap), a bar at
    the height of its own length on the tower, as the piano roll puts a note at its pitch: a phrase of 4 s on the
    scalogram's 4 s row, spanning the time it plays, the sections and the line below (the view reaches down to the whole
    window, below the scalogram's slowest period). Its colour is its family's: a copy (`base=`, decision 026) takes its
    base's, dashed; nodes of one length at one time stack in lanes; a line that splices nothing shows none. So the splice
    tree is drawn by scale over the ridges it makes: Pop's `&tune` sits on the 9.6 s row where the meter's *section* line
    is; a MIDI file converted to cells shows the folder's phrases and their copies where they return.
  - **meter**: dashed lines across the scalogram at the beat and the bar of the meter that drives the piece (its tempo
    cell's step and turn, `mainTempo`) and the sections' usual length, labelled; the bars' lines where they are far
    enough apart to see. The levels **heard against those written** (`layout/explained.ts`) are a layer of the tower strip at the
    right (below): each heard level at its period, a bar as long as it is strong, white where a level written meets it
    (its row names it), orange alone with its period (unexplained); a level written that is not heard, a hollow ring. A
    written level the scalogram can't hold is left out. The share of each, in the toolbar (*levels*).
  - **patterns** (off by default): the motifs heard at two time scales (`engine/time/motifs.ts`), boxed round their notes
    with their ratio, and the foldings alike at two levels or in rhythm and pitch (`engine/time/necklace.ts`), listed at
    the bottom; over the first ten minutes.

  Which layers are on, and the scalogram's signal, are kept in this browser.

## Hands

Drag to move along, the wheel (or a trackpad's sideways swipe) to zoom (or move), two fingers to pinch; a click (no
drag) plays from there (`playback.seek`); a double click, or **fit**, shows the whole piece.

## How it is worked out

- The notes are the plan's (`eventsBetween`), over the view's length, worked out only while the view is shown.
- The scalogram is `engine/time/` ([the note](https://github.com/yggi/cells/blob/main/docs/notes/scalogram.md)), run in a worker (`ui/time.worker.ts`): a day's
  piece takes about a minute; *listening…* says it's at work. It starts once the code has been still for 0.4 s, and a
  newer piece ends the old job.
- The sound is rendered offline by cells, in a worker (`audio/export.ts` `renderStretch`: what the live player plays) five seconds at a time, one round of a loop, the
  first five minutes at most, only while the waterfall or the waveform is on: a render's cost grows faster than its
  length (Pop's 96 s at once took over two minutes in a headless browser; 40 s of Korobeiniki takes 1.9 s in five
  second stretches, 2.4 s in ten, 6.3 s at once), so stretches keep it linear and the waveform fills in as they
  come. The waterfall is worked out from it in the worker. A note ringing across a stretch's start is cut there.
- The geometry (the axes, zoom, pan, follow, ticks, zones) is `layout/timeview.ts`; what each layer shows (the notes
  of a round, the cells' spans, the structure's lanes, the patterns, the meter, the levels and the boundaries heard)
  `layout/timelayers.ts`; the scalogram's, the waterfall's and the notes' pixels `layout/timepictures.ts`; each layer
  drawn `ui/timedraw.ts`; the view itself (its state, the worker, the render, the hands) `ui/TimeView.svelte`; the settings `ui/state/time.svelte.ts`; the colours `--time-*` (app.css) and `TIME` (theme.ts).

Pictures: `node tools/gallery.mjs time [pieces…]` (the gallery skill), each piece in each state.
