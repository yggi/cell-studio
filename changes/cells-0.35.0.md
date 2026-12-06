### Changed
- **The language moves to v0.35.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)):
  - **`cycle=` is gone; `%` says where a thing comes round.** `step=1m%8` comes round after eight bars, `step=16n%2m` after two, and `over=&t%1` bounds a read past a table's end. A grid's size is `map=edo(19)`. Writing `cycle=` is an error that names what replaces it.
  - **`loop=` is a rate, and only a rate.** A slow `loop=` line that isn't a voice now starts notes at its rate, like a `step=` line. **`hold`** makes it a held signal, as a vibrato or a filter sweep wants (`&vib hold loop=5 0 .1 0 -.1`).
  - **`helix=span`**: each lap a span higher (a sequence that climbs, a counting bass, the saw). **`&bar.bar`** and **`&line.lap`** are the digits that grow, and `mirror` works on `loop=`.
  - **A rest between stacks keeps the chord in force**, so a line `over=` an imported score's chords reads the chord through each rest.
  - **A compressor on a voice** (`compressor=`, cells' decision 114): this app doesn't play it yet (#741), so a piece that writes it, such as the tutorial's new *Compressor*, plays uncompressed here.
  - **New in the library**: the tutorial's *Helix* and *Compressor*; *Waveforms*' saw is now `ramp helix=12`, rising through the cycle and falling at once.

  A saved piece that writes `cycle=` opens as an error: rewrite it with `%` (on a tap's bars, `step=1m cycle=8` → `step=1m%8`; the other cases are in cells' changelog). One with a slow `loop=` line that should hold (a vibrato, chord changes, a sweep in a parameter) now plays it as notes: add `hold` after its name. No rule of Migrate rewrites either.
