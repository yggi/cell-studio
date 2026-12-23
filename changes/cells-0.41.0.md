### Changed

- **The language moves to v0.41.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor, straight from v0.40.0. No saved `.cells` piece has to change.
  - A mono live input (`s=input(…)`) plays 3 dB louder, as loud as the same sound in stereo, and its right side is no longer lost when it turns stereo while it plays. This app feeds no live input yet.
  - A slider or a choice can name itself, `free(0, -3..3, label="inversion")`, and its control here shows that name; one that names itself no other way is headed by the word it sets (`snap`, `gaps`, `invert`), where it said `choose`.
  - What the style map and a query find from learned use reaches up to a fifth farther past a style area's edge.
  - **In cells, not used here yet:** a processor on a voice's own line, `&lead loop=C4 from synth through arpeggiator`. The library here holds no processor to name.
