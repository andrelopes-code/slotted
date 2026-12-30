/**
 * The state of a session that ends after a time without activity: active,
 * then a warning before the end, then expired. The end is read from the
 * clock, never counted from ticks, and the tabs of one origin share it.
 */

export type SessionPhase = 'active' | 'warning' | 'expired';

/** Why a session ended: the time ran out, the reader signed out, or another tab ended it. */
export type SessionEndReason = 'timeout' | 'signOut' | 'elsewhere';

export interface SessionSnapshot {
  readonly phase: SessionPhase;
  /** When the session ends, in milliseconds since the epoch. */
  readonly endsAt: number;
  /** When the warning starts. */
  readonly warnsAt: number;
}

export interface SessionWatchOptions {
  /** Milliseconds without activity before the warning. */
  idleTimeout: number;
  /** Milliseconds the warning lasts before the session ends; never less than 20 seconds. */
  warningDuration?: number | undefined;
  /** The server's own end of the session; the session never outlives it. */
  expiresAt?: number | null | undefined;
  /**
   * The channel the tabs of one application share the session on; `null` keeps
   * it to this tab. Two applications of one origin that name the same channel end
   * each other's sessions, so the name is the application's.
   */
  channel: string | null;
}

export interface SessionWatchEvents {
  onChange(snapshot: SessionSnapshot): void;
  onExpire(reason: SessionEndReason): void;
}

export interface SessionWatch {
  snapshot(): SessionSnapshot;
  /** Records activity; ignored during the warning, which only `extend` answers. */
  activity(): void;
  /** Starts the idle time again, with the server's new end when it gave one. */
  extend(expiresAt?: number | null): void;
  /** Ends the session now, in every tab. */
  signOut(): void;
  update(options: SessionWatchOptions): void;
  destroy(): void;
}

/** WCAG 2.2.1: a reader has at least 20 seconds to ask for more time. */
export const SESSION_MIN_WARNING = 20_000;
/**
 * The milliseconds before the end at which a session warns the reader when
 * nothing states it: 60000.
 */
export const SESSION_DEFAULT_WARNING = 60_000;

/** Activity is recorded at most once a second, and told to other tabs at most once every five. */
const ACTIVITY_THROTTLE = 1_000;
const BROADCAST_THROTTLE = 5_000;
const LONGEST = 2 ** 31 - 1;
const ACTIVITY_EVENTS = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;

type Message =
  | { type: 'activity'; at: number }
  | { type: 'extend'; at: number; expiresAt: number | null }
  | { type: 'signOut' };

/**
 * Watches activity on the document and moves the session through its
 * phases. A timeout is held for the next change only; when a hidden page
 * shows again, the phase is read from the clock at once.
 */
export function createSessionWatch(
  initial: SessionWatchOptions,
  events: SessionWatchEvents,
): SessionWatch {
  let options = initial;
  let lastActivity = Date.now();
  let expiresAt = initial.expiresAt ?? null;
  let phase: SessionPhase = 'active';
  let told = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  let channel = openChannel(initial.channel);
  let destroyed = false;

  const snapshot = (): SessionSnapshot => {
    const warning = Math.max(
      SESSION_MIN_WARNING,
      options.warningDuration ?? SESSION_DEFAULT_WARNING,
    );
    const idleEnd = lastActivity + options.idleTimeout + warning;
    const endsAt = expiresAt === null ? idleEnd : Math.min(idleEnd, expiresAt);

    return { phase, endsAt, warnsAt: endsAt - warning };
  };

  const over = () => destroyed || phase === 'expired';

  const end = (reason: SessionEndReason) => {
    if (over()) return;

    phase = 'expired';
    clearTimeout(timer);
    events.onChange(snapshot());
    events.onExpire(reason);
  };

  const evaluate = () => {
    if (over()) return;

    const now = Date.now();
    const current = snapshot();

    if (now >= current.endsAt) {
      end('timeout');

      return;
    }

    const next: SessionPhase = now >= current.warnsAt ? 'warning' : 'active';

    if (next !== phase) {
      phase = next;
      events.onChange(snapshot());
    }

    clearTimeout(timer);
    timer = setTimeout(
      evaluate,
      Math.min(LONGEST, (next === 'warning' ? current.endsAt : current.warnsAt) - now),
    );
  };

  const post = (message: Message) => channel?.postMessage(message);

  const restart = (at: number, nextExpiresAt: number | null | undefined) => {
    lastActivity = Math.max(lastActivity, at);
    if (nextExpiresAt !== undefined) expiresAt = nextExpiresAt;
    phase = 'active';
    events.onChange(snapshot());
    evaluate();
  };

  const onActivity = () => {
    const now = Date.now();

    if (phase !== 'active' || now - lastActivity < ACTIVITY_THROTTLE) return;
    /* A machine that slept ran no timer: what comes after the end starts nothing again. */
    if (now >= snapshot().endsAt) return evaluate();

    lastActivity = now;

    if (now - told >= BROADCAST_THROTTLE) {
      told = now;
      post({ type: 'activity', at: now });
    }

    evaluate();
  };

  const onMessage = (event: MessageEvent<Message>) => {
    const message = event.data;

    if (over()) return;
    if (message.type === 'signOut') return end('elsewhere');
    if (message.at >= snapshot().endsAt) return evaluate();
    if (message.type === 'extend') return restart(message.at, message.expiresAt);
    if (phase === 'active') {
      lastActivity = Math.max(lastActivity, message.at);
      evaluate();
    }
  };

  const onVisible = () => {
    if (document.visibilityState === 'visible') evaluate();
  };

  for (const type of ACTIVITY_EVENTS) {
    document.addEventListener(type, onActivity, { capture: true, passive: true });
  }

  document.addEventListener('visibilitychange', onVisible);
  channel?.addEventListener('message', onMessage);
  evaluate();

  return {
    snapshot,
    activity: onActivity,
    extend(nextExpiresAt) {
      const now = Date.now();

      if (now >= snapshot().endsAt) evaluate();
      if (over()) return;

      post({ type: 'extend', at: now, expiresAt: nextExpiresAt ?? expiresAt });
      restart(now, nextExpiresAt);
    },
    signOut() {
      post({ type: 'signOut' });
      end('signOut');
    },
    update(next) {
      if (destroyed) return;

      if (next.channel !== options.channel) {
        channel?.close();
        channel = openChannel(next.channel);
        channel?.addEventListener('message', onMessage);
      }

      /* What ended under the old limits stays ended under the new ones. */
      evaluate();
      if (next.expiresAt !== options.expiresAt) expiresAt = next.expiresAt ?? null;
      options = next;
      evaluate();
    },
    destroy() {
      destroyed = true;
      clearTimeout(timer);

      for (const type of ACTIVITY_EVENTS) {
        document.removeEventListener(type, onActivity, { capture: true });
      }

      document.removeEventListener('visibilitychange', onVisible);
      channel?.close();
      channel = null;
    },
  };
}

function openChannel(name: string | null): BroadcastChannel | null {
  if (name === null || typeof BroadcastChannel === 'undefined') return null;

  return new BroadcastChannel(name);
}
