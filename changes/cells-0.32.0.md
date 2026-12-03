### Changed
- **The language moves to v0.32.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)):
  - **A chord held in a pitch sum is a chord on each note**: `(&chords + &strike) * &keys`, with `[0,2,4]` held under `&strike`'s steps, strikes the whole chord on each step where it played only the chord's top note. *Chords* plays 78 notes in its first 40 s → 202, as its text says it does.
  - **Five examples play in the key they name**: *Chords*, *Ending*, *Mirrors*, *Sympathy* (its flute) and *Worn* added the tonic twice and played a step or a sixth away; their voices are set at a C now, each moved by a whole number of semitones and nothing else.
  - **`scale()` plays a turned table as its mode**: `scale(&blues[<<1], C)` plays the major blues from C, where it played the table unturned. A pick in `scale()` (`&blues[2]`) is an error.
  - **A stepped line that splices a cell with a `step=` of its own** (`&a step=16n 0 0` in `&s step=8n &a`) is an error that says what to write; it played at the line's step, the cell's own unread.
  - **A stepped line of hits splices into another as its hits** (`&ref step=16n &hat[:4] ~ &hat[5:]`), where it was the error "has no voice", and a spliced bar of rests is rests.
  - **A note below −100 dB is no note**: a level that sums to a hair above 0 no longer sends a note-on at velocity 1 to a MIDI card.
  - **New in the library**: the noise tables `white(n)`, `pink(n)` and `brown(n, step)` and the example *Noises*; Morse code, the fragment `morse` in a new facet `code`, and the example *Telegraph*.
  - **The 24 instruments and the vibrato are templates of one head**: `&horn from clarinet` takes one under another name, and `&leadV loop=D4 from clarinet` sets its voice before `from`.
  - **The patch view offers a voice's `pan=` as a jack**: patching into an unwritten `pan=` writes `pan=.5...5 * &cell`, zero depth at the centre.
  - **Each head of a from line carries its own attributes**: `&drums, &drumsOut show=mix from …` shows one head as a mix and leaves the other.
  - The default band has the click as a member (`clickline=`, `&clickOut`); no example passes one.

  A saved piece that takes an instrument, the vibrato or the band opens with a warning on its `from` line, "has changed since this piece was saved": the fragment's identity moved with its first line, and its current version plays the same notes. A saved piece that holds a chord under a melody plays more notes; one that turns `scale()`'s table plays the mode; one that picks in `scale()`, or splices a cell stepped otherwise into a stepped line, opens as an error that names what to write; one that spliced a line of hits, an error before, plays.
