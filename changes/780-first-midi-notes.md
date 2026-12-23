### Fixed

- **MIDI out's first notes after Play go out ahead of their time** (#780): they were sent 30 to 60 ms late, so a synth played them at once, after the built-in sound. With a MIDI output plugged in, Play now starts a tenth of a second later and sends the first notes at once. Saved `.cells` pieces are unchanged.
