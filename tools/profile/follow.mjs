// What following a session costs the page when it begins (#672): a fake version 2 host behind a fake lobby (Playwright's
// routeWebSocket) that serves Funk's two scores (src/session/jambot-scores.json, Jambot's own), a bar a beat ahead as a
// host does. One JSON line per run: the longest main-thread task after joining (`longMax`), how many tasks over 50 ms, the
// events each of the first bars played (a whole bar 0 is 36, bar 1 34, bar 2 36, bar 3 29 or 30: a reference run with
// LEAD=10), the bars lacked, and the rejoins. A host's first bar begins LEAD seconds (2.5) after its welcome.
//   npm run build && npx vite preview --port 4173 &
//   node tools/profile/follow.mjs http://localhost:4173/ <throttle> <runs> [seconds=14]
// env PROFILE=out.json: also a CPU profile from the join (a build with --minify false, then tools/profile/agg.mjs).
import { chromium } from './playwright.mjs';
import fs from 'node:fs';
const [url, throttle = '1', runs = '1', secs = '14'] = process.argv.slice(2);
const fixture = JSON.parse(fs.readFileSync(new URL('../../src/session/jambot-scores.json', import.meta.url), 'utf8'));
const [A, B] = fixture.sections; // Funk: intro (bar 0) and groove (bar 8)
const BPM = 104;
const BAR = (60 / BPM) * 4; // seconds a bar
const OFFSET = 100; // host page clock less this page's
const HEARD = -40; // output less its page
const forecast = { from: 0, count: 0, changed: [] };
const muse = { offer: null, memory: [], asOf: null, lastPlayed: null, log: [], dropped: [], players: { host: 'Jambot' } };
const b = await chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--no-sandbox'] });
const out = [];
for (let r = 0; r < Number(runs); r++) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage();
  await p.addInitScript(() => {
    window.__long = [];
    new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__long.push({ at: e.startTime, ms: e.duration }))).observe({ entryTypes: ['longtask'] });
  });
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  const cdp = await ctx.newCDPSession(p);
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: Number(throttle) });
  const timers = [];
  let t0 = null; // the page's clock (s) of bar 0's start
  const conduct = (sec, bar) => {
    const c = sec.conducts.find((x) => x.bar === bar);
    return { bar, start: t0 + OFFSET + HEARD + bar * BAR, seed: c.seed, entropy: c.entropy, offer: null, foreseen: c.foreseen };
  };
  await p.routeWebSocket(/lobby\.test/, (ws) => {
    const say = (message) => ws.send(JSON.stringify({ op: 'said', message }));
    ws.onMessage(async (raw) => {
      const m = JSON.parse(String(raw));
      if (m.op === 'join') return ws.send(JSON.stringify({ op: 'joined', session: m.session }));
      if (m.op !== 'tell') return;
      const k = m.message;
      if (k.kind === 'join') {
        const now = await p.evaluate(() => performance.now() / 1000);
        t0 = now + Number(process.env.LEAD ?? 2.5); // bar 0 begins 2.5 s after the welcome, as a host's first bar a little ahead
        const known = [0, 1];
        say({
          kind: 'welcome',
          protocol: 33,
          session: 'jam',
          resume: 'token',
          song: { seed: 1, start: t0 + OFFSET + HEARD, track: {}, swing: {}, tempoMeter: {}, conducts: known.map((bar) => conduct(A, bar)), scores: [A.score] },
          forecast,
          muse,
          fragments: [],
          band: { id: 'band', hash: 'e2:0b7a' },
        });
        // (a host composes bar k + 2 on bar k + 1's last beat: its conduct then, the next section's score with its first bar)
        for (let bar = 2; bar < 16; bar++) {
          const sec = bar < 8 ? A : B;
          const at = t0 + (bar - 1) * BAR - 60 / BPM; // page clock
          timers.push(
            setTimeout(
              async () => {
                const nowp = await p.evaluate(() => performance.now() / 1000).catch(() => null);
                if (nowp === null) return;
                if (bar === 8) say({ kind: 'score', ...B.score });
                say({ kind: 'conduct', ...conduct(sec, bar) });
              },
              Math.max(0, (at - now) * 1000),
            ),
          );
        }
      } else if (k.kind === 'ping') say({ kind: 'pong', sent: k.sent, host: k.sent + OFFSET, heard: HEARD });
    });
  });
  await p.goto(url);
  await p.waitForFunction(() => window.cellStudio?.session, null, { timeout: 30000 });
  await p.waitForTimeout(1500);
  const before = await p.evaluate(() => performance.now());
  if (process.env.PROFILE) {
    await cdp.send('Profiler.enable');
    await cdp.send('Profiler.setSamplingInterval', { interval: 500 });
    await cdp.send('Profiler.start');
  }
  await p.evaluate(() => window.cellStudio.session.join('ws://lobby.test/', 'jam', 'Cell studio'));
  await p.waitForTimeout(Number(secs) * 1000);
  if (process.env.PROFILE) {
    const { profile } = await cdp.send('Profiler.stop');
    fs.writeFileSync(process.env.PROFILE, JSON.stringify(profile));
  }
  const res = await p.evaluate((before) => {
    const s = window.cellStudio.session.state();
    const long = window.__long.filter((l) => l.at >= before);
    const pl = window.cellStudio.session.played();
    const ev = Array.isArray(pl) ? pl : (pl.events ?? []);
    const perBar = {};
    for (const e of ev) perBar[e.bar] = (perBar[e.bar] ?? 0) + 1;
    return {
      perBar: Object.fromEntries(Object.entries(perBar).slice(0, 4)),
      status: s.status,
      rejoins: s.rejoins,
      dropped: s.dropped,
      played: s.sound?.played,
      lackedBars: (s.sound?.lacked ?? []).map((l) => `${l.bar}:${l.kind}`),
      lacks: s.sound?.lacks,
      silent: s.sound?.silent,
      bars: s.sound?.bars?.slice(0, 4),
      longtasks: long.length,
      longMax: Math.round(Math.max(0, ...long.map((l) => l.ms))),
      longs: long.slice(0, 6).map((l) => `${Math.round(l.at - before)}+${Math.round(l.ms)}`),
    };
  }, before);
  out.push({ run: r, throttle: Number(throttle), ...res, errors: errs.slice(0, 2) });
  console.log(JSON.stringify(out.at(-1)));
  timers.forEach(clearTimeout);
  await ctx.close();
}
await b.close();
