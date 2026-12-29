/**
 * An instant written relative to now — "5 minutes ago", "in 2 hours" — in the
 * locale asked for, with the date itself past a threshold, the full date for a
 * tooltip and a reader, and the instant the words next change.
 *
 * Units are truncated, never rounded: "1 minute ago" stays true from 60 to
 * 119 seconds, so the text changes exactly at `nextChange` and a binding that
 * wakes then never redraws the same words.
 */

export type RelativeTimeInput = Date | number | string;
export type RelativeTimeStyle = 'long' | 'short' | 'narrow';
export type RelativeTimeNumeric = 'auto' | 'always';

export interface RelativeTimeRequest {
  value: RelativeTimeInput;
  /**
   * Milliseconds since the epoch. Without a clock — a server that states
   * none, and the client hydrating its markup — the date itself is written,
   * which both agree on.
   */
  now?: number | undefined;
  locale?: string | undefined;
  style?: RelativeTimeStyle | undefined;
  /** `auto` writes "yesterday" and "now" where the locale has a word. */
  numeric?: RelativeTimeNumeric | undefined;
  /** Days after which the date itself is written. `null` never writes it. Defaults to 7. */
  absoluteAfter?: number | null | undefined;
  /** The zone the date and the time are written in. Defaults to the runtime's. */
  timeZone?: string | undefined;
}

export interface RelativeTimeDisplay {
  readonly text: string;
  /** Whether `text` is the date itself rather than a distance. */
  readonly absolute: boolean;
  /** The instant in ISO 8601, for `<time datetime>`. */
  readonly iso: string;
  /** Weekday, date, time and zone: the tooltip and what a reader hears after `text`. */
  readonly full: string;
  /** When `text` next changes, in milliseconds since the epoch; `null` when it does not. */
  readonly nextChange: number | null;
}

const SECOND = 1000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** Each unit, its length, and the distance from which the next unit takes over. */
const UNITS: readonly (readonly [Intl.RelativeTimeFormatUnit, number, number])[] = [
  ['second', SECOND, MINUTE],
  ['minute', MINUTE, HOUR],
  ['hour', HOUR, DAY],
  ['day', DAY, 7 * DAY],
  ['week', 7 * DAY, 30 * DAY],
  ['month', 30 * DAY, 365 * DAY],
  ['year', 365 * DAY, Infinity],
];

/**
 * Writes how far an instant is from now, such as "3 hours ago", in one locale;
 * `null` for a value that is no instant.
 */
export function formatRelativeTime(request: RelativeTimeRequest): RelativeTimeDisplay | null {
  const instant = instantOf(request.value);

  if (instant === null) return null;

  const { locale, timeZone } = request;
  const now = request.now ?? instant;
  const stated = request.absoluteAfter === undefined ? 7 : request.absoluteAfter;
  const after = request.now === undefined ? 0 : stated;
  const distance = Math.abs(now - instant);
  const past = instant <= now;
  const common = {
    iso: new Date(instant).toISOString(),
    full: fullDate(instant, locale, timeZone),
  };

  if (after !== null && distance >= after * DAY) {
    return {
      ...common,
      text: absoluteDate(instant, now, locale, timeZone),
      absolute: true,
      nextChange: past ? null : instant - after * DAY + 1,
    };
  }

  const [unit, size] = UNITS.find(([, , below]) => distance < below)!;
  const count = Math.floor(distance / size);
  const relative = new Intl.RelativeTimeFormat(locale, {
    style: request.style ?? 'long',
    numeric: request.numeric ?? 'auto',
  });

  return {
    ...common,
    text: relative.format(past ? -count : count, unit),
    absolute: false,
    nextChange: past || count === 0 ? instant + (count + 1) * size : instant - count * size + 1,
  };
}

/** Milliseconds since the epoch, or `null` for a value that names no instant. */
export function instantOf(value: RelativeTimeInput): number | null {
  const instant =
    value instanceof Date ? value.getTime() : typeof value === 'number' ? value : Date.parse(value);

  return Number.isFinite(instant) ? instant : null;
}

/** The date alone: "Mar 2" this year, "Feb 5, 2025" in another. */
function absoluteDate(instant: number, now: number, locale?: string, timeZone?: string) {
  const year = (at: number) =>
    new Intl.DateTimeFormat('en-US', { year: 'numeric', timeZone }).format(at);
  const sameYear = year(instant) === year(now);

  return new Intl.DateTimeFormat(locale, {
    month: 'short',
    day: 'numeric',
    ...(sameYear ? {} : { year: 'numeric' }),
    timeZone,
  }).format(instant);
}

function fullDate(instant: number, locale?: string, timeZone?: string) {
  return new Intl.DateTimeFormat(locale, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    timeZoneName: 'short',
    timeZone,
  }).format(instant);
}
