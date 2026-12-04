### Changed
- **The language moves to v0.33.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)):
  - **A level that ramps is written `ramp`**, a word of its own, where it was `map=lin`: `&swell ramp loop=.25 .2 1`. The vibrato the code view suggests for `pitch=` is written so, and the `map=` picker no longer offers `lin`.
  - **A tape's read head reads with `read=&tape`**, the twin of a tape's `write=`; `play=` is a gate's alone.
  - **`gain=` on a gate is an error** that names `level=`, a gate's level; it did nothing there before.
  - **`wrap` on a ramp** glides its last step into the next lap's first, and **a walk can start where it is told**, `brown(n, step, lo..hi, start)`.
  - **A MIDI file can open differently**: a unison is two notes, the grid is chosen by note ends as well as starts, two lines that overlap by chance are no glide, and opening a MIDI file the app saved gives its text back.
  - **New in the library**: the example *Ramps*, one pad moved four ways by ramps.

  A saved piece plays as it did. One that writes `map=lin`, or `play=` on a read head, opens with a warning naming the new spelling (cells' Migrate rewrites both), and the next minor version of the language makes each an error. One that writes `gain=` on a gate opens as an error: write the number in `level=`.
