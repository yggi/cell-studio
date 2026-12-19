### Changed
- **Cell studio plays through cells' live player** (#755): every piece is rendered by cells in a background worker and played by an audio worklet, in place of the app's own sound (Tone.js, gone). The transport, edits, keys, held values, the five hands, MIDI out and MIDI in, takes and the live views work as before; a followed Jambot session plays through it, each note as the host's players play it, and a turntable turned while stopped sounds the notes it passes. A piece can sound slightly different, as cells renders it. Saved pieces are unchanged.
- **Render the piece to WAV, the time view's waveform and `cellStudio.measure` are cells' render** (#755, #519): the file sounds as the live player plays it, worked out in the background so the page stays free.
### Removed
- **`?player=` and `?engine=`** (#755): the address no longer picks the app's own chain or a worker for its windows; there is one player.
