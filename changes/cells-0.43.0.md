### Changed

- **The language moves to v0.43.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor. Every example plays the same notes. What can change a saved `.cells` piece:
  - A line of chords spliced by name (`&changes &I &IV`), inverted, led or voiced is read as the chords it plays, by `over=`, `on=` and a processor, where a reader heard other notes or none, with the warning "aren't entries".
  - `on=&line` follows a melody a note at a time, where it kept to the melody's lowest number.
  - A length in note values (`delaytime=8n`) follows a tempo that cells move, where it kept the first bar's.
  - `on=&c[>>1]`, a length on a cell that isn't there (`delaytime=&nope`) and a length in a unit that is none (`length=500ms`) are errors that say what to write.
  - The default band holds its intensity from 0 to 1 again, so a loud song's drop is no longer past full.
- **A named sum of notes is a line**, `&c [&shape + &roots]`, played, read, turned and spliced as any other. The graph wires what it adds into it, and the sheet says what moves its notes.
- **A time is a time:** `glide=8n`, `loop=1m`, `map=adsr .01 8n 0 4n`. The graph draws each as a wire from its clock, and the sheet says an envelope's times as they are written.

### Fixed

- Chords that a line reads by name (`over=&changes` with `&changes &I &IV`) are lit in the graph while they play, where they were dimmed.
