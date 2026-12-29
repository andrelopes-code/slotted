/**
 * A number split into the columns that roll: one per digit, keyed by its
 * place (`i0` the ones, `i3` the thousands, `f1` the tenths), so a digit keeps
 * its column when the number gains or loses places, and the symbols between
 * them, which do not roll. Every character comes from `Intl.NumberFormat`.
 */

export type RollingTrend = 'auto' | 'up' | 'down';

export interface RollingNumberRequest {
  value: number;
  locale?: string | undefined;
  /** The options of `Intl.NumberFormat`: a currency, a percent, the fraction digits. */
  format?: Intl.NumberFormatOptions | undefined;
}

export type RollingPart =
  { type: 'digit'; key: string; digit: number } | { type: 'symbol'; key: string; text: string };

export interface RollingNumberDisplay {
  parts: RollingPart[];
  /** The number as it is read and copied. */
  text: string;
  /** The ten digits of the locale's numbering system, 0 to 9. */
  digits: readonly string[];
}

/** A strip holds 0–9 twice, so a roll through 9 to 0 never runs backwards. */
export const STRIP_CELLS = 20;

const MINUS = '−';

/**
 * The marks Intl writes around a number in a right-to-left locale. They stay
 * in the text that is read; the drawn columns, laid out left to right in the
 * order Intl wrote them, need none.
 */
const BIDI_MARKS = /^[\u061c\u200e\u200f]+$/;

/**
 * Splits a formatted number into the digits and symbols a rolling counter
 * animates; `null` for a number that is not finite.
 */
export function formatRollingNumber(request: RollingNumberRequest): RollingNumberDisplay | null {
  if (!Number.isFinite(request.value)) return null;

  const formatter = new Intl.NumberFormat(request.locale, request.format);
  const raw = formatter.formatToParts(request.value);
  const digits = digitsOf(formatter.resolvedOptions());
  let place = raw
    .filter((part) => part.type === 'integer')
    .reduce((count, part) => count + [...part.value].length, 0);
  let fraction = 0;
  const seen = new Map<string, number>();
  const parts: RollingPart[] = [];

  for (const part of raw) {
    if (part.type === 'integer' || part.type === 'fraction') {
      for (const glyph of part.value) {
        const key = part.type === 'integer' ? `i${--place}` : `f${++fraction}`;

        parts.push({ type: 'digit', key, digit: digits.indexOf(glyph) });
      }

      continue;
    }

    const text = part.type === 'minusSign' ? MINUS : part.value;

    if (BIDI_MARKS.test(text)) continue;

    const key = part.type === 'group' ? `g${place}` : `${part.type}${occurrence(seen, part.type)}`;

    parts.push({ type: 'symbol', key, text });
  }

  const text = raw.map((part) => (part.type === 'minusSign' ? MINUS : part.value)).join('');

  return { parts, text, digits };
}

/** The direction the digits roll, or `null` when the number did not change. */
export function rollTrend(from: number, to: number, trend: RollingTrend): 'up' | 'down' | null {
  if (from === to) return null;
  if (trend !== 'auto') return trend;

  return to > from ? 'up' : 'down';
}

/**
 * The cells a strip rolls between, from where it stands (a fraction while a
 * roll is running) to the digit it rests on, in the stated direction.
 */
export function rollTarget(
  at: number,
  digit: number,
  direction: 'up' | 'down',
): { from: number; to: number } {
  const from = at % 10;

  if (direction === 'up') return { from, to: digit >= from ? digit : digit + 10 };

  return digit <= from ? { from, to: digit } : { from: from + 10, to: digit };
}

function digitsOf(options: Intl.ResolvedNumberFormatOptions): string[] {
  const digit = new Intl.NumberFormat(options.locale, {
    numberingSystem: options.numberingSystem,
    useGrouping: false,
  });

  return Array.from({ length: 10 }, (_, value) => digit.format(value));
}

function occurrence(seen: Map<string, number>, type: string): number {
  const count = seen.get(type) ?? 0;

  seen.set(type, count + 1);

  return count;
}
