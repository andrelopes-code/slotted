import { inject, InjectionToken } from '@angular/core';
import type { DateGranularity, PlainDate } from '@slotted/core/date';
import { inheritDefaults } from '@slotted/core';

/** A run of days, either end of which may still be open while it is drawn. */
export interface DateRange {
  readonly start: PlainDate | null;
  readonly end: PlainDate | null;
}

/**
 * What the calendar holds, which depends on what it was asked to collect: one
 * date, a run of them, or a set.
 */
export type CalendarValue = PlainDate | DateRange | PlainDate[] | null;

/** How many dates the reader may choose. */
export type CalendarSelectionMode = 'single' | 'range' | 'multiple';

/** Which grid the calendar is showing. The heading walks up; Escape walks down. */
export type CalendarView = 'day' | 'month' | 'quarter' | 'year';

/**
 * The smallest thing the reader chooses. `week` keeps the day grid and makes
 * a press choose the week a day falls in. `month`, `quarter` and `year` make
 * the grid of that period the one a choice is made in: the calendar opens
 * there, a cell is the value, written as the first day of its period, and no
 * lower grid is shown.
 */
export type CalendarGranularity = DateGranularity;

/** What happens to a day belonging to the month either side. */
export type CalendarOutsideDays = 'shown' | 'selectable' | 'hidden';

/** Where the content of a day stands in the `fill` layout. */
export type CalendarDayAlign = 'center' | 'start';

/** How the `fill` layout marks today. */
export type CalendarTodayMark = 'dot' | 'disc';

/** What a mark says: a tone, or a slot of the data palette. */
export type CalendarDayMarkTone =
  'accent' | 'info' | 'success' | 'warning' | 'danger' | `data-${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8}`;

/** What falls on a day. */
export interface CalendarMark {
  count?: number;
  tone?: 'accent' | 'info' | 'success' | 'warning' | 'danger';
}

/**
 * The calendar system the value is written in. One value today, and an axis
 * rather than a silence: a second calendar system is a second arithmetic, and
 * declaring the axis now is what keeps its arrival from being a contract break.
 */
export type CalendarCalendar = 'gregory';

export interface CalendarDefaults {
  calendar: CalendarCalendar;
  firstDayOfWeek: number | undefined;
  fixedWeeks: boolean;
  months: number;
  /**
   * Unset is not `shown`: a calendar showing one month draws the days either
   * side of it, and a calendar showing two would draw the same six days in
   * both grids. See the resolution in `calendar.ts`.
   */
  outsideDays: CalendarOutsideDays | undefined;
  timeZone: string | undefined;
  /** The day it is, stated by the application. Unset, the clock answers in `timeZone`. */
  today: PlainDate | undefined;
  weekNumbers: boolean;
}

const FALLBACK: CalendarDefaults = {
  calendar: 'gregory',
  firstDayOfWeek: undefined,
  fixedWeeks: false,
  months: 1,
  outsideDays: undefined,
  timeZone: undefined,
  today: undefined,
  weekNumbers: false,
};

/**
 * The injection token that holds the defaults of every calendar; set them with
 * `provideCalendarDefaults`.
 */
export const CALENDAR_DEFAULTS = new InjectionToken<CalendarDefaults>('slotted calendar defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application decides once which day its weeks start on, which zone answers
 * "today" or which day it is, and whether its calendars keep a fixed six-row grid — rather than
 * repeating the same inputs on every instance. Its words and the locale that
 * writes its months come from the language in force (`provideSlotted`).
 *
 * `fixedWeeks` is the one worth setting where calendars live in popovers: a
 * surface that grows a row between one press of "next" and the next moves the
 * target the reader was aiming at.
 */
export function provideCalendarDefaults(defaults: Partial<CalendarDefaults>) {
  return {
    provide: CALENDAR_DEFAULTS,
    useFactory: (): CalendarDefaults =>
      inheritDefaults(
        inject(CALENDAR_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a calendar renders as here, before it states anything of its own. */
export function injectCalendarDefaults(): CalendarDefaults {
  return inject(CALENDAR_DEFAULTS);
}
