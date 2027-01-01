### Changed

- **The language moves to v0.44.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor. Every example plays the same notes. What can change a saved `.cells` piece: **all a section steps starts again with it**. A level, a parameter's or `legato=`'s line, an added pitch and a harmony stepped by a section start from their top each time it is switched on, as its notes do, where they ran on. To keep the section's time running, write `restart=free` on it; to keep that line alone as it was, step it by the meter.

### Fixed

- A named sum inside a named sum, `&d [&c + 12]`, is drawn with one wire from `&c` and lit while it plays, where `&c` was left unwired and its parts were wired into `&d`. The sheet names `&c` as what `&d` is made of.
