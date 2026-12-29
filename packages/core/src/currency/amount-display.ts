/**
 * Drawing one sum of money: the parts a binding renders, the value they stand
 * for, and the sign they show. Reading it back is `createCurrencyFormat`'s.
 *
 * Every character comes from `Intl.NumberFormat.formatToParts` in the locale
 * asked for, so the side of the currency, the separators and the numbering
 * system are the locale's. Two marks are this module's: the minus sign is
 * U+2212, and the parentheses of an accounting negative are the sign part.
 */

import { digitsOf } from '../number';
import type { CurrencyDisplay, CurrencyUnit } from './currency';
import { amountFromUnit, createCurrencyFormat } from './currency';

/** A piece of a drawn sum. `literal` is the locale's own spacing and has no part. */
export type AmountDisplayPartType =
  'sign' | 'currency' | 'integer' | 'decimal' | 'fraction' | 'compact' | 'pad' | 'literal';

export interface AmountDisplayPart {
  readonly type: AmountDisplayPartType;
  readonly text: string;
}

/** Which side of nought the drawn value is on, read from what is drawn. */
export type AmountSign = 'positive' | 'negative' | 'zero';

/** Which way of a change is the good one. */
export type AmountGoodWhen = 'up' | 'down' | 'none';

export type AmountTone = 'success' | 'danger' | 'neutral';

export interface AmountDisplayRequest {
  value: number;
  /** An ISO 4217 code. It decides the minor units. */
  currency: string;
  locale?: string | undefined;
  /** `minor` reads `value` as an integer of the currency's minor unit. */
  unit?: CurrencyUnit | undefined;
  currencyDisplay?: CurrencyDisplay | undefined;
  signDisplay?: 'auto' | 'always' | 'exceptZero' | 'negative' | 'never' | undefined;
  currencySign?: 'standard' | 'accounting' | undefined;
  notation?: 'standard' | 'compact' | undefined;
  compactDisplay?: 'short' | 'long' | undefined;
  /** Overrides the currency's minor units, for a unit price. */
  fractionDigits?: number | undefined;
  /**
   * The fraction digits of the column this sum aligns in. A sum with fewer
   * gets a `pad` part: the separator and zeros it does not draw, which a
   * stylesheet keeps invisible so the separators line up.
   */
  alignFraction?: number | undefined;
}

export interface AmountDisplay {
  readonly parts: readonly AmountDisplayPart[];
  /** The visible text: every part but `pad`. */
  readonly text: string;
  /** The value in major units, for the `value` attribute. */
  readonly value: number;
  readonly sign: AmountSign;
  /** The whole value a compact figure rounds, in standard notation; `null` otherwise. */
  readonly full: string | null;
}

const MINUS = '−';

/** Formats an amount of money in one locale, from major or minor units, standard or compact. */
export function formatAmount(request: AmountDisplayRequest): AmountDisplay {
  const { currency, currencyDisplay, fractionDigits, locale } = request;
  const format = createCurrencyFormat({ currency, currencyDisplay, fractionDigits, locale });
  const value = amountFromUnit(request.value, request.unit ?? 'major', format);
  const compact = request.notation === 'compact';
  const standard = intlFormat(request, format.minorUnits, false);
  const parts = drawnParts(intlFormat(request, format.minorUnits, compact).formatToParts(value));
  const padded = withPad(parts, request.alignFraction, decimalSeparator(locale));

  return {
    parts: padded,
    text: padded
      .filter((part) => part.type !== 'pad')
      .map((part) => part.text)
      .join(''),
    value,
    sign: signOf(parts, value, digitsOf(format.locale)[0] ?? '0'),
    full: compact ? standard.format(value).replace('-', MINUS) : null,
  };
}

/** Success or danger by the sign and the valence the consumer stated; neutral without one. */
export function amountTone(sign: AmountSign, goodWhen: AmountGoodWhen): AmountTone {
  if (sign === 'zero' || goodWhen === 'none') return 'neutral';

  return (sign === 'positive') === (goodWhen === 'up') ? 'success' : 'danger';
}

/**
 * The formatter of one request. The family states the digits; under compact
 * notation it states none unless asked, so `Intl` rounds to the figure a
 * compact number is for rather than to two places of a million.
 */
function intlFormat(request: AmountDisplayRequest, minorUnits: number, compact: boolean) {
  const bare = request.currencyDisplay === 'none';
  const digits =
    compact && request.fractionDigits === undefined
      ? {}
      : { minimumFractionDigits: minorUnits, maximumFractionDigits: minorUnits };

  /* `negative` is ES2023 and newer than this package's `lib`; the runtimes it supports have it. */
  const options = {
    ...digits,
    ...(bare
      ? { style: 'decimal' }
      : {
          style: 'currency',
          currency: request.currency,
          currencyDisplay: request.currencyDisplay ?? 'symbol',
          currencySign: request.currencySign ?? 'standard',
        }),
    signDisplay: request.signDisplay ?? 'auto',
    ...(compact ? { notation: 'compact', compactDisplay: request.compactDisplay ?? 'short' } : {}),
  } as Intl.NumberFormatOptions;

  return new Intl.NumberFormat(request.locale, options);
}

/** `Intl`'s parts in this family's vocabulary, runs of one type merged. */
function drawnParts(parts: readonly Intl.NumberFormatPart[]): AmountDisplayPart[] {
  const drawn: { type: AmountDisplayPartType; text: string }[] = [];

  for (const part of parts) {
    const type = typeOf(part);
    const text = part.type === 'minusSign' ? MINUS : part.value;
    const last = drawn.at(-1);

    if (last && last.type === type && type !== 'sign') last.text += text;
    else drawn.push({ type, text });
  }

  return drawn;
}

function typeOf(part: Intl.NumberFormatPart): AmountDisplayPartType {
  switch (part.type) {
    case 'minusSign':
    case 'plusSign':
      return 'sign';
    case 'currency':
      return 'currency';
    case 'integer':
    case 'group':
      return 'integer';
    case 'decimal':
      return 'decimal';
    case 'fraction':
      return 'fraction';
    case 'compact':
      return 'compact';
    default:
      /* The parentheses are how an accounting locale writes the sign. */
      return part.value.trim() === '(' || part.value.trim() === ')' ? 'sign' : 'literal';
  }
}

/** The separator and zeros a short fraction leaves out, after its last digit. */
function withPad(
  parts: AmountDisplayPart[],
  columnDigits: number | undefined,
  separator: string,
): AmountDisplayPart[] {
  const own = parts.find((part) => part.type === 'fraction')?.text.length ?? 0;

  if (columnDigits === undefined || own >= columnDigits) return parts;

  const pad = `${own === 0 ? separator : ''}${'0'.repeat(columnDigits - own)}`;
  const lastDigit = parts.reduce(
    (last, part, index) => (part.type === 'integer' || part.type === 'fraction' ? index : last),
    -1,
  );

  return [
    ...parts.slice(0, lastDigit + 1),
    { type: 'pad', text: pad },
    ...parts.slice(lastDigit + 1),
  ];
}

function decimalSeparator(locale: string | undefined) {
  return (
    new Intl.NumberFormat(locale).formatToParts(1.5).find((part) => part.type === 'decimal')
      ?.value ?? '.'
  );
}

/** Negative when a sign is drawn as one, nought when every drawn digit is the locale's zero. */
function signOf(parts: readonly AmountDisplayPart[], value: number, zero: string): AmountSign {
  const digits = parts
    .filter((part) => part.type === 'integer' || part.type === 'fraction')
    .flatMap((part) => [...part.text])
    .filter((character) => /\p{Nd}/u.test(character));

  if (digits.every((digit) => digit === zero || digit === '0')) return 'zero';

  return value < 0 ? 'negative' : 'positive';
}
