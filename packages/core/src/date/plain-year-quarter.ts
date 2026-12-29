import { daysInMonth, plainDate } from './plain-date';
import type { PlainDate } from './plain-date';

/** A quarter of a year: a fiscal report, a target, a tax period. */
export interface PlainYearQuarter {
  readonly year: number;
  readonly quarter: number;
}

/** Builds a quarter, refusing one a year does not have. */
export function plainYearQuarter(year: number, quarter: number): PlainYearQuarter {
  if (!Number.isInteger(year)) throw new RangeError(`year must be an integer, got ${year}`);
  if (!Number.isInteger(quarter) || quarter < 1 || quarter > 4) {
    throw new RangeError(`quarter must be 1 to 4, got ${quarter}`);
  }

  return { year, quarter };
}

/** A year and a quarter and nothing else. */
export function isPlainYearQuarter(value: unknown): value is PlainYearQuarter {
  if (typeof value !== 'object' || value === null) return false;

  const candidate = value as Partial<PlainYearQuarter> & { month?: unknown; day?: unknown };

  return (
    Number.isInteger(candidate.year) &&
    Number.isInteger(candidate.quarter) &&
    candidate.month === undefined &&
    candidate.day === undefined
  );
}

/** `YYYY-Qn`. */
export function toISOYearQuarter(value: PlainYearQuarter): string {
  return `${String(value.year).padStart(4, '0')}-Q${String(value.quarter)}`;
}

/** Orders two quarters for `sort`: negative when `a` is earlier, 0 on the same quarter. */
export function compareYearQuarter(a: PlainYearQuarter, b: PlainYearQuarter): number {
  return a.year !== b.year ? a.year - b.year : a.quarter - b.quarter;
}

/** Whether two values are the same quarter; two `null` are the same. */
export function isSameYearQuarter(
  a: PlainYearQuarter | null | undefined,
  b: PlainYearQuarter | null | undefined,
): boolean {
  if (a === null || a === undefined || b === null || b === undefined) return a === b;

  return compareYearQuarter(a, b) === 0;
}

/** The quarter a date falls in. */
export function yearQuarterOf(date: PlainDate): PlainYearQuarter {
  return { year: date.year, quarter: Math.ceil(date.month / 3) };
}

/** The first day of the quarter. */
export function quarterStart(value: PlainYearQuarter): PlainDate {
  return plainDate(value.year, value.quarter * 3 - 2, 1);
}

/** The last day of the quarter. */
export function quarterEnd(value: PlainYearQuarter): PlainDate {
  const month = value.quarter * 3;

  return plainDate(value.year, month, daysInMonth(value.year, month));
}
