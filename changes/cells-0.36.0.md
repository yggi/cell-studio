### Changed

- **The language moves to v0.36.0** ([its changelog](https://github.com/yggi/cells/blob/main/CHANGELOG.md)), a minor version for changed type signatures this app doesn't implement. A saved piece plays as before.
  - **New examples:** *42 Wales*, *An ensemble* and *MIDI knobs*.
  - **Pieces on patches:** *Zelluläre Aktivität*, *Hypercell* and *Cellular Brothers* now play on the seed's engines and patches (cells' decision 131), and their graphs draw the patches' knobs.
    - Hypercell's hook is one copy of an instrument, `&hookV`, where it was two saws.
    - Cellular Brothers sounds slightly different, by three changes the owner accepted: a kick that drops in 50 ms, a riser from 300 Hz, a sub through a 6 kHz low-pass.
  - **In cells, not used here yet:** MIDI programs and controllers on a voice, keys held and pressed into an instrument, a tempo moved by cells, and loops written per lap of the bar (`loop=cycle(&bar)/n`).
