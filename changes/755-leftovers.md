### Removed
- **`?lookahead=` and the latency test's look-ahead setting** (#755): they tuned the app's own sound chain, gone with the switch to cells' live player. The latency test now runs three settings, about 6 minutes. A kept look-ahead is forgotten on the next visit.
- **Late and left-out notes in the performance report** (#755): the live player renders in a worker, so a busy page no longer makes notes late; the report counts the notes sounded, and the audio rows show underruns.
