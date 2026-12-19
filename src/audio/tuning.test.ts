import { describe, expect, it } from 'vitest';
import { DEFAULT_TUNING, parseLatency, resolveTuning } from './tuning';

const none = { latency: null };

describe('tuning', () => {
  it('parses the hints and a number of seconds, and nothing else', () => {
    expect(parseLatency('interactive')).toBe('interactive');
    expect(parseLatency('balanced')).toBe('balanced');
    expect(parseLatency('0.05')).toBe(0.05);
    expect(parseLatency('2')).toBeNull();
    expect(parseLatency('fast')).toBeNull();
    expect(parseLatency('')).toBeNull();
  });
  it('is the safe default when nothing is asked for', () => {
    expect(resolveTuning('', none).tuning).toEqual(DEFAULT_TUNING);
    expect(resolveTuning('?perf', none).keep).toEqual(none);
  });
  it('takes the address, and keeps it', () => {
    const r = resolveTuning('?latency=interactive', none);
    expect(r.tuning).toEqual({ latencyHint: 'interactive' });
    expect(r.keep).toEqual({ latency: 'interactive' });
  });
  it('uses what was kept, and the address wins over it', () => {
    expect(resolveTuning('', { latency: '0.05' }).tuning.latencyHint).toBe(0.05);
    expect(resolveTuning('?latency=balanced', { latency: '0.05' }).tuning.latencyHint).toBe('balanced');
  });
  it('off forgets it; nonsense is ignored', () => {
    expect(resolveTuning('?latency=off', { latency: 'interactive' })).toMatchObject({ tuning: DEFAULT_TUNING, keep: { latency: null } });
    expect(resolveTuning('?latency=nonsense', { latency: 'interactive' }).tuning.latencyHint).toBe('interactive');
  });
});
