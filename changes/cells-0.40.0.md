### Changed

- **The language moves to v0.40.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor.
  - A rest in a line a sound parameter reads now leaves the parameter unwritten there: a filter lets the sound through, where it filtered at the range's bottom. No example writes such a rest. The edge's payload already drew a rest as a gap, and still does.
  - `metric_accent` is plain cells: funk's graph gains its meter line, so its live view and its layout move. `metric_accent(meter=7/8)` no longer reads: a saved piece that wrote it writes a meter line and passes it, `meter=&grades` with `&grades meter("7/8", 16n) step=16n`.
  - **In cells, not used here yet:** the Scale lock, `snap=`, `tie`, `lead` and `each`, voicings (`invert`, `drop`, `spread`), the extended Sequencer and Euclid as lanes, and the bytecode's header v2. This app plays no processor over the keys and reads no bytecode.

### Added

- **The style map draws each preset style's area** (cells decisions 132 and 145): Pop's and Synth-pop's, their point ± their reach on the two axes shown, with a fainter blend one reach past the edge, where a query has the whole distance to the style's centre. A piece placed at a style (`* from style=&synthPop`) carries the area's reach, so the map holds it as loosely as the area is wide.
- **A template's sliders move and are kept** (cells decision 143, point 7): a `free()` in a fragment a piece takes (the seed's `lane`: its notes, velocity, gate, chance, ratchet and shift) is its copy's control. Its slider moves, and Keep writes it on the copy's `from` line, `&kick from lane(voice=&bd, notes=free(0 ~ 0 ~))`, where before it stood still.
