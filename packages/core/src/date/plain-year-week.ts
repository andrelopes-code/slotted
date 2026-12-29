import { addDays, compareDate, daysBetween, plainDate, startOfWeek } from './plain-date';
import type { PlainDate } from './plain-date';
import type { WeekRules } from './week-rules';

/**
 * A week of a year, with no day: a sprint, a payroll week, a shipping week.
 * `year` is the week-numbering year, which is not always the year of every day
 * in it: under ISO 8601, Thursday 31 December 2026 is in week 53 of 2026 and
 * Monday 4 January 2027 opens week 1 of 2027.
 */
export interface PlainYearWeek {
  readonly year: number;
  readonly week: number;
}

/** Builds a week, refusing a number no year has. */
export function plainYearWeek(year: number, week: number): PlainYearWeek {
  if (!Number.isInteger(year)) throw new RangeError(`year must be an integer, got ${year}`);
  if (!Number.isInteger(week) || week < 1 || week > 53) {
    throw new RangeError(`week must be 1 to 53, got ${week}`);
  }

  return { year, week };
}

/** A year and a week and nothing else. */
export function isPlainYearWeek(value: unknown): value is PlainYearWeek {
  if (typeof value !== 'object' || value === null) return false;

  const candidate = value as Partial<PlainYearWeek> & { month?: unknown; day?: unknown };

  return (
    Number.isInteger(candidate.year) &&
    Number.isInteger(candidate.week) &&
    candidate.month === undefined &&
    candidate.day === undefined
  );
}

/** `YYYY-Www`, ISO 8601's week form. */
export function toISOYearWeek(value: PlainYearWeek): string {
  return `${String(value.year).padStart(4, '0')}-W${String(value.week).padStart(2, '0')}`;
}

/** Orders two weeks for `sort`: negative when `a` is earlier, 0 on the same week. */
export function compareYearWeek(a: PlainYearWeek, b: PlainYearWeek): number {
  return a.year !== b.year ? a.year - b.year : a.week - b.week;
}

/** Whether two values are the same week; two `null` are the same. */
export function isSameYearWeek(
  a: PlainYearWeek | null | undefined,
  b: PlainYearWeek | null | undefined,
): boolean {
  if (a === null || a === undefined || b === null || b === undefined) return a === b;

  return compareYearWeek(a, b) === 0;
}

/** The week a date falls in, under the rules given. */
export function yearWeekOf(date: PlainDate, rules: WeekRules): PlainYearWeek {
  const next = firstWeekStart(date.year + 1, rules);

  if (compareDate(date, next) >= 0) return { year: date.year + 1, week: 1 };

  const own = firstWeekStart(date.year, rules);
  const year = compareDate(date, own) < 0 ? date.year - 1 : date.year;
  const start = year === date.year ? own : firstWeekStart(year, rules);

  return { year, week: Math.floor(daysBetween(start, date) / 7) + 1 };
}

/** The first day of the week. */
export function weekStart(value: PlainYearWeek, rules: WeekRules): PlainDate {
  return addDays(firstWeekStart(value.year, rules), (value.week - 1) * 7);
}

/** The last day of the week. */
export function weekEnd(value: PlainYearWeek, rules: WeekRules): PlainDate {
  return addDays(weekStart(value, rules), 6);
}

/** 52 or 53. */
export function weeksInYear(year: number, rules: WeekRules): number {
  return daysBetween(firstWeekStart(year, rules), firstWeekStart(year + 1, rules)) / 7;
}

/** Whether the year has the week: week 53 exists in some years only. */
export function isValidYearWeek(value: PlainYearWeek, rules: WeekRules): boolean {
  return value.week >= 1 && value.week <= weeksInYear(value.year, rules);
}

/* Week 1 starts on the first day of the week holding 1 January, unless that week holds too few days of the year. */
function firstWeekStart(year: number, rules: WeekRules): PlainDate {
  const january = plainDate(year, 1, 1);
  const start = startOfWeek(january, rules.firstDay);
  const daysOfYear = 7 - daysBetween(start, january);

  return daysOfYear >= rules.minimalDays ? start : addDays(start, 7);
}
