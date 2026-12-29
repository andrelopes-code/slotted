import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `calendar` writes on its own. */
export interface CalendarMessages {
  /** The paging buttons over the day grid, which step a month. */
  readonly nextMonth: Message;
  readonly previousMonth: Message;
  /** The paging buttons over the month grid, which step a year. */
  readonly nextYear: Message;
  readonly previousYear: Message;
  /** The paging buttons over the year grid, which step a page of years. */
  readonly nextYears: Message;
  readonly previousYears: Message;
  /** A day's mark, said after its number: with a count, and without one. */
  readonly markCount: Message;
  readonly marked: Message;
  /** The press on a week number that chooses the whole week. */
  readonly chooseWeek: Message<{ week: number }>;
  /** A week a week picker offers, with the days it runs between. */
  readonly weekDescription: Message<{ week: number; range: string }>;
  /** A quarter's cell, drawn short, and its name with the year. */
  readonly quarter: Message<{ quarter: number }>;
  readonly quarterName: Message<{ quarter: number; year: string; months: string }>;
}

export const en: CalendarMessages = {
  nextMonth: 'Next month',
  previousMonth: 'Previous month',
  nextYear: 'Next year',
  previousYear: 'Previous year',
  nextYears: 'Next years',
  previousYears: 'Previous years',
  markCount: '{count, plural, one {# item} other {# items}}',
  marked: 'has items',
  chooseWeek: 'Choose week {week}',
  weekDescription: 'Week {week}, {range}',
  quarter: 'Q{quarter}',
  quarterName: 'Q{quarter} {year}, {months}',
};

/**
 * The words `calendar` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const calendarMessages: MessageFamily<'calendar', CalendarMessages> = {
  name: 'calendar',
  base: en,
};
