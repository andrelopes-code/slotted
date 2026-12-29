import { durationLabel } from '../date/time-range';

export type TimerTone = 'neutral' | 'warning' | 'danger';

export type TimerFormat = 'digital' | 'words';

/**
 * The time a pausable timer has run: what it ran before its last pause, and
 * the instant it resumed, `null` while paused. The total is read from the
 * clock, never added up from ticks, so a throttled tab loses nothing.
 */
export interface TimerSpan {
  readonly elapsed: number;
  readonly since: number | null;
}

export interface TimerRequest {
  /** Counts down to this instant (ms since the epoch), then counts how late it is. */
  readonly deadline?: number | undefined;
  /** Where a deadline countdown started, for the share a ring draws. */
  readonly from?: number | undefined;
  /** Counts down this many ms of run time; without it and without a deadline, counts up. */
  readonly duration?: number | undefined;
  readonly span: TimerSpan;
  readonly now: number;
  readonly warnAt?: number | null | undefined;
  readonly dangerAt?: number | null | undefined;
  readonly format: TimerFormat;
}

export interface TimerReading {
  /** The ms the text states: what is left, what has run, or how late it is. */
  readonly shown: number;
  readonly direction: 'down' | 'up';
  readonly overdue: boolean;
  /** A countdown at zero. A deadline stays complete while it counts how late it is. */
  readonly complete: boolean;
  readonly tone: TimerTone;
  /** The share still left, 1 to 0, when the length of the countdown is known. */
  readonly fraction: number | null;
  /** The instant the text next changes, or `null` when it never does on its own. */
  readonly nextChange: number | null;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;

/** A timer that did not start: nothing counted. */
export const TIMER_STOPPED: TimerSpan = { elapsed: 0, since: null };

/** A timer that counts from this instant. */
export function startTimer(now: number): TimerSpan {
  return { elapsed: 0, since: now };
}

/** The milliseconds a timer counted until this instant. */
export function timerElapsed(span: TimerSpan, now: number): number {
  return span.since === null ? span.elapsed : span.elapsed + Math.max(0, now - span.since);
}

/** The timer stopped at this instant, with the time it counted. */
export function pauseTimer(span: TimerSpan, now: number): TimerSpan {
  return span.since === null ? span : { elapsed: timerElapsed(span, now), since: null };
}

/** The timer counting again from this instant. */
export function resumeTimer(span: TimerSpan, now: number): TimerSpan {
  return span.since === null ? { elapsed: span.elapsed, since: now } : span;
}

/**
 * Where a timer stands at `now`. A countdown is rounded up, so the last second
 * reads `0:01` until it is over, and an elapsed time is rounded down. The text
 * changes on the unit it shows: every second, or every minute for words at an
 * hour or more.
 */
export function readTimer(request: TimerRequest): TimerReading {
  const { deadline, duration, format, now, span } = request;

  if (deadline !== undefined) {
    const left = deadline - now;
    const length = request.from === undefined ? null : deadline - request.from;
    const fraction = length === null || length <= 0 ? null : clamp(left / length);

    /* The first second past the deadline reads as the end, not as "0 sec overdue". */
    if (left <= 0 && left > -SECOND) {
      return {
        shown: 0,
        direction: 'down',
        overdue: false,
        complete: true,
        tone: 'danger',
        fraction,
        nextChange: deadline + SECOND,
      };
    }

    const overdue = left <= 0;
    const shown = overdue ? -left : left;

    return {
      shown,
      direction: overdue ? 'up' : 'down',
      overdue,
      complete: overdue,
      tone: overdue ? 'danger' : toneOf(left, 'down', request),
      fraction,
      nextChange: now + untilChange(shown, overdue ? 'up' : 'down', format),
    };
  }

  const elapsed = timerElapsed(span, now);
  const running = span.since !== null;

  if (duration !== undefined) {
    const left = Math.max(0, duration - elapsed);
    const complete = left === 0;

    return {
      shown: left,
      direction: 'down',
      overdue: false,
      complete,
      tone: complete ? 'danger' : toneOf(left, 'down', request),
      fraction: duration <= 0 ? null : clamp(left / duration),
      nextChange: running && !complete ? now + untilChange(left, 'down', format) : null,
    };
  }

  return {
    shown: elapsed,
    direction: 'up',
    overdue: false,
    complete: false,
    tone: toneOf(elapsed, 'up', request),
    fraction: null,
    nextChange: running ? now + untilChange(elapsed, 'up', format) : null,
  };
}

/** When a running countdown reaches zero, or `null` when it does not on its own. */
export function timerEndsAt(request: Omit<TimerRequest, 'format'>): number | null {
  if (request.deadline !== undefined) return request.deadline;
  if (request.duration === undefined || request.span.since === null) return null;

  return request.span.since + (request.duration - request.span.elapsed);
}

/**
 * `1:05:09` past an hour, `05:09` below, hours adding up past a day. The
 * digits are the locale's; the separator is the colon in every locale, which
 * keeps the server and every browser on the same text.
 */
export function formatTimerDigital(ms: number, direction: 'down' | 'up', locale?: string): string {
  const total = Math.floor(rounded(ms, direction) / SECOND);
  const hours = Math.floor(total / 3600);
  const minutes = Math.floor((total % 3600) / 60);
  const seconds = total % 60;
  const two = new Intl.NumberFormat(locale, { minimumIntegerDigits: 2, useGrouping: false });
  const one = new Intl.NumberFormat(locale, { useGrouping: false });

  return hours > 0
    ? `${one.format(hours)}:${two.format(minutes)}:${two.format(seconds)}`
    : `${two.format(minutes)}:${two.format(seconds)}`;
}

/** "1 hr 5 min", "4 min 12 sec": seconds only below an hour. */
export function formatTimerWords(ms: number, direction: 'down' | 'up', locale?: string): string {
  const value = rounded(ms, direction);

  return durationLabel(value / SECOND, locale, value >= HOUR ? 'minute' : 'second');
}

/** Writes milliseconds as a countdown or a count up shows them, in digits or in words. */
export function formatTimer(
  ms: number,
  direction: 'down' | 'up',
  format: TimerFormat,
  locale?: string,
): string {
  return format === 'digital'
    ? formatTimerDigital(ms, direction, locale)
    : formatTimerWords(ms, direction, locale);
}

function toneOf(ms: number, direction: 'down' | 'up', request: TimerRequest): TimerTone {
  const reached = (limit: number | null | undefined) =>
    limit !== null && limit !== undefined && (direction === 'down' ? ms <= limit : ms >= limit);

  if (reached(request.dangerAt)) return 'danger';
  if (reached(request.warnAt)) return 'warning';

  return 'neutral';
}

/** The ms until the shown unit turns over. */
function untilChange(ms: number, direction: 'down' | 'up', format: TimerFormat): number {
  const unit = format === 'words' && rounded(ms, direction) >= HOUR ? MINUTE : SECOND;
  const rest = ms % unit;

  if (direction === 'down') return rest === 0 ? unit : rest;

  return unit - rest;
}

function rounded(ms: number, direction: 'down' | 'up'): number {
  return direction === 'down' ? Math.ceil(ms / SECOND) * SECOND : Math.floor(ms / SECOND) * SECOND;
}

function clamp(value: number): number {
  return Math.min(1, Math.max(0, value));
}
