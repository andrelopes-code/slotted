import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { sessionDialTicks, sessionWarnAt } from './session-dial';
import { createSessionWatch } from './session-timeout';
import type { SessionEndReason, SessionPhase, SessionWatch } from './session-timeout';

const T0 = Date.UTC(2026, 11, 5, 9);
const watches: SessionWatch[] = [];

function watch(options: Parameters<typeof createSessionWatch>[0]) {
  const phases: SessionPhase[] = [];
  const ends: SessionEndReason[] = [];
  const session = createSessionWatch(options, {
    onChange: (snapshot) => phases.push(snapshot.phase),
    onExpire: (reason) => ends.push(reason),
  });

  watches.push(session);

  return { session, phases, ends };
}

/** BroadcastChannel delivers on the event loop, which fake timers leave real. */
async function delivered() {
  for (let turn = 0; turn < 5; turn += 1) await new Promise((resolve) => setImmediate(resolve));
}

describe('createSessionWatch', () => {
  beforeEach(() => {
    vi.useFakeTimers({ now: T0, toFake: ['setTimeout', 'clearTimeout', 'Date'] });
  });

  afterEach(() => {
    for (const session of watches.splice(0)) session.destroy();
    vi.useRealTimers();
  });

  it('warns after the idle time and ends after the warning', () => {
    const { session, phases, ends } = watch({
      idleTimeout: 60_000,
      warningDuration: 30_000,
      channel: null,
    });

    expect(session.snapshot()).toEqual({
      phase: 'active',
      endsAt: T0 + 90_000,
      warnsAt: T0 + 60_000,
    });

    vi.advanceTimersByTime(60_000);

    expect(phases).toEqual(['warning']);

    vi.advanceTimersByTime(30_000);

    expect(phases).toEqual(['warning', 'expired']);
    expect(ends).toEqual(['timeout']);
  });

  /* A machine that slept runs no timer: the first key after it is read before the clock is. */
  it.each([
    ['activity', (session: SessionWatch) => session.activity()],
    ['a request for more time', (session: SessionWatch) => session.extend()],
  ])('ends, rather than starts again, on %s after its end', (_, act) => {
    const { session, ends } = watch({
      idleTimeout: 60_000,
      warningDuration: 30_000,
      channel: null,
    });

    vi.setSystemTime(T0 + 8 * 3_600_000);
    act(session);

    expect(session.snapshot().phase).toBe('expired');
    expect(ends).toEqual(['timeout']);
  });

  it('stays ended when a longer limit arrives after the end', () => {
    const { session, ends } = watch({ idleTimeout: 60_000, channel: null });

    vi.setSystemTime(T0 + 3_600_000);
    session.update({ idleTimeout: 24 * 3_600_000, channel: null });

    expect(session.snapshot().phase).toBe('expired');
    expect(ends).toEqual(['timeout']);
  });

  it('takes from another tab only the activity of a session that had not ended', async () => {
    const channel = `test-${Math.random()}`;
    const { session, ends } = watch({ idleTimeout: 60_000, warningDuration: 30_000, channel });
    const other = new BroadcastChannel(channel);

    vi.setSystemTime(T0 + 95_000);
    other.postMessage({ type: 'activity', at: T0 + 50_000 });
    await delivered();
    expect(session.snapshot()).toMatchObject({ phase: 'active', endsAt: T0 + 140_000 });

    vi.setSystemTime(T0 + 8 * 3_600_000);
    other.postMessage({ type: 'extend', at: T0 + 8 * 3_600_000, expiresAt: null });
    await delivered();
    other.close();

    expect(session.snapshot().phase).toBe('expired');
    expect(ends).toEqual(['timeout']);
  });

  it('says nothing after it is destroyed, whatever arrives', () => {
    const { session, phases, ends } = watch({ idleTimeout: 60_000, channel: null });

    session.destroy();
    session.extend(T0 + 1_000);
    session.update({ idleTimeout: 1, channel: null });
    session.signOut();
    vi.advanceTimersByTime(3_600_000);

    expect([phases, ends]).toEqual([[], []]);
  });

  it('never warns for less than 20 seconds', () => {
    const { session } = watch({ idleTimeout: 10_000, warningDuration: 5_000, channel: null });

    expect(session.snapshot().endsAt - session.snapshot().warnsAt).toBe(20_000);
  });

  it('starts the idle time again on activity, at most once a second, and not during the warning', () => {
    const { session, phases } = watch({
      idleTimeout: 60_000,
      warningDuration: 30_000,
      channel: null,
    });

    vi.advanceTimersByTime(50_000);
    document.dispatchEvent(new KeyboardEvent('keydown'));

    expect(session.snapshot().warnsAt).toBe(T0 + 110_000);

    vi.advanceTimersByTime(60_000);
    document.dispatchEvent(new KeyboardEvent('keydown'));

    expect(phases).toEqual(['warning']);
    expect(session.snapshot().phase).toBe('warning');
  });

  it('extends from the warning, with the server’s new end when it gives one', () => {
    const { session, phases } = watch({
      idleTimeout: 60_000,
      warningDuration: 30_000,
      expiresAt: T0 + 70_000,
      channel: null,
    });

    expect(session.snapshot().endsAt).toBe(T0 + 70_000);

    vi.advanceTimersByTime(45_000);
    session.extend(T0 + 600_000);

    expect(phases).toEqual(['warning', 'active']);
    expect(session.snapshot().endsAt).toBe(T0 + 45_000 + 90_000);
  });

  it('ends with signOut, and does not end twice', () => {
    const { session, ends } = watch({ idleTimeout: 60_000, channel: null });

    session.signOut();
    vi.advanceTimersByTime(200_000);

    expect(ends).toEqual(['signOut']);
  });

  it('shares activity, extension and sign-out between tabs', async () => {
    const channel = `test-${Math.random()}`;
    const first = watch({ idleTimeout: 60_000, warningDuration: 30_000, channel });
    const second = watch({ idleTimeout: 60_000, warningDuration: 30_000, channel });

    vi.advanceTimersByTime(20_000);
    first.session.activity();
    await delivered();

    expect(second.session.snapshot().warnsAt).toBe(T0 + 80_000);

    vi.advanceTimersByTime(65_000);
    first.session.extend();
    await delivered();

    expect(second.session.snapshot().phase).toBe('active');

    first.session.signOut();
    await delivered();

    expect(second.ends).toEqual(['elsewhere']);
  });
});

describe('sessionDialTicks', () => {
  it('keeps the share left lit, ending at twelve, with the hand first', () => {
    const ticks = sessionDialTicks(47 / 60);
    const lit = ticks.filter((tick) => tick.on);

    expect(ticks).toHaveLength(60);
    expect(lit).toHaveLength(47);
    expect(ticks.findIndex((tick) => tick.on)).toBe(13);
    expect(ticks.findIndex((tick) => tick.head)).toBe(13);
    expect(ticks[0]).toMatchObject({ x1: 72, y1: 6, major: true, on: false });
  });

  it('lights every tick when full and none when empty', () => {
    expect(sessionDialTicks(1).every((tick) => tick.on)).toBe(true);
    expect(sessionDialTicks(0).some((tick) => tick.on || tick.head)).toBe(false);
  });
});

describe('sessionWarnAt', () => {
  it('starts the warning tone at 30% left, and no later than 15 seconds before the end', () => {
    expect(sessionWarnAt(0, 60_000)).toBe(18_000);
    expect(sessionWarnAt(0, 20_000)).toBe(15_000);
  });
});
