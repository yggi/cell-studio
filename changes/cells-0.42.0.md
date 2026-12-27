### Changed

- **The language moves to v0.42.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor, straight from v0.41.0. Three things can change a saved `.cells` piece:
  - A line that turns 20 times a second or faster and alone starts a voice's notes, `&n step=256 0`, is an error: it is a wave now, as it is with `loop=`. Repeat its steps, `&n step=256 0!16`, and it plays the same notes.
  - A tape or a resonator hears a mix at its written level once, where a level under 1 counted twice, so a piece that records or excites with one is louder there. To keep the old sound, give it a mix of its own, `&send [&mix * .3]` and `write=&send`.
  - A sum of values isn't held at 1 as a level: `&pad * &fade` with a `&fade` that sums past 1 is louder there. Scale its terms so they sum to 1.
- **A mix is a place:** a compressor, a filter or a distortion on a mix acts on its sum, and `compressorkey=&kicks` has a compressor listen to another mix. The graph draws that key as a wire into the mix.
- **Any number that moves takes any value**, `lpf=&k[>>1]`, `level=.2..0.6 * &g`, `gain=&cut`. The graph wires the cell itself into what it moves.
- **A voice is put through processors on its own line**, `&lead s=saw loop=C4 through harmonizer through arpeggiator`, from the library's twelve small ones. The graph draws them as the voice, with the cells the line names (`harmonizer(key=&key)`) wired into it. **Pipes** is a new piece of three such chains.
- In the keys dock, the controls of the Arpeggiator, the Euclid, the Chords and the Scale lock that a browser kept go back to where cells has them: they have new addresses.

### Fixed

- What a sum of values adds, and what moves a mix's own parameters, is lit in the graph while it plays, where it was dimmed.
