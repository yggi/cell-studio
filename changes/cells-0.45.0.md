### Changed

- **The language moves to v0.45.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor. Every example plays the same notes. What can change a saved `.cells` piece:
  - A chance on a named cell drops its notes: `&a?` throws for each note of `&a`, where the chance was ignored. To keep every note, take the `?` out.
  - Chords written with `hold` change under the melody that reads them (`&chords hold over=&key step=1m [0,2,4] [3,5,7]`), where they stayed on the first. To keep the first, take the `step=` or `loop=` off them. The graph draws such chords as the table they are, turning, where it drew an oscillation.
- **A named cell is a step** wherever its notes written out would be: `[&a] 9`, `[7 [&a]]`, `[&a|&b]`, and `<0 4 7>*&r` goes through its laps.
- **The Lanes processor carries a device's locks:** lines for cutoff, resonance and send, a value or a rest a step.
