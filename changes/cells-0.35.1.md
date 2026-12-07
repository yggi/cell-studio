### Changed

- **The language moves to v0.35.1** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a patch: nothing a saved piece plays changes.
  - **Figures over the chord in force**: `up(n)`, `down(n)`, `updown(n)`, `played(n)` and `pick(n)` as a line's braid read n laps of the chord's tones from where it was struck, and `gaps` rests where the harmony rests (cells' decision 120). **`%&c`** starts a line's order again where another strikes (decision 121). New in the library: the tutorial's *An arpeggio over the chords* (`figures`).
  - **The MIDI import can write a harmony**: `&held`, every note sounding, for a line to read with `over=&held`.
  - **A recording as a voice's source** (`s=sound(…)`, decision 115) and **a sound head's processors** (decision 116): this app doesn't play either yet (#744, #745), so such a voice is silent here and a head plays without its processors.
  - A tape of notes now warns where it is given a sound tape's wear, or its heads `wander=` or a processor, each of which did nothing.
