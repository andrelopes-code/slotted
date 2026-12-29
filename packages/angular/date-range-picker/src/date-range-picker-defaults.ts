import { inject, InjectionToken } from '@angular/core';
import type { PeriodValue, PlainDate } from '@slotted/core/date';
import { inheritDefaults } from '@slotted/core';

export type { DateRange } from '@slotted/angular/calendar';

/** Where the surface opens, before the positioner has read the room. */
export type DateRangePickerPlacement =
  'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end';

/** `auto` is a bottom sheet on a phone, a touch screen of 480px or less; `popover` stays anchored there too. */
export type DateRangePickerPresentation = 'auto' | 'popover';

export type DateRangePickerSize = 'sm' | 'md' | 'lg';
export type DateRangePickerVariant = 'outline' | 'subtle' | 'plain';
export type DateRangePickerCalendar = 'gregory';

/**
 * What the length counts. A booking counts nights and a leave request counts
 * days, and the same pair of dates gives 4 or 5: the family names the unit
 * rather than choosing for the product. `days` counts both ends.
 */
export type DateRangePickerCount = 'days' | 'nights';

/** A run of periods: the week, month, quarter or year each end falls in. */
export interface PeriodRange<Period extends PeriodValue = PeriodValue> {
  readonly start: Period | null;
  readonly end: Period | null;
}

/** The end being edited: the field carrying `data-current`, and the end the next press in the grid writes. */
export type DateRangePickerPosition = 'start' | 'end';

export interface DateRangePickerDefaults {
  calendar: DateRangePickerCalendar;
  /** Whether the panel keeps a draft until Apply. */
  confirm: boolean;
  count: DateRangePickerCount;
  months: number;
  placement: DateRangePickerPlacement;
  presentation: DateRangePickerPresentation;
  size: DateRangePickerSize;
  timeZone: string | undefined;
  /** The day it is, stated by the application. Unset, the clock answers in `timeZone`. */
  today: PlainDate | undefined;
  variant: DateRangePickerVariant;
}

const FALLBACK: DateRangePickerDefaults = {
  calendar: 'gregory',
  confirm: true,
  count: 'days',
  months: 2,
  placement: 'bottom-start',
  presentation: 'auto',
  size: 'md',
  timeZone: undefined,
  today: undefined,
  variant: 'outline',
};

/**
 * The injection token that holds the defaults of every date range picker; set
 * them with `provideDateRangePickerDefaults`.
 */
export const DATE_RANGE_PICKER_DEFAULTS = new InjectionToken<DateRangePickerDefaults>(
  'slotted date range picker defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application decides once what a run counts, which zone answers "today"
 * and how many months it shows — rather than repeating the same inputs on every
 * picker in a form. The locale that writes its dates and every word it says
 * come from the language in force (`provideSlotted`).
 */
export function provideDateRangePickerDefaults(defaults: Partial<DateRangePickerDefaults>) {
  return {
    provide: DATE_RANGE_PICKER_DEFAULTS,
    useFactory: (): DateRangePickerDefaults =>
      inheritDefaults(
        inject(DATE_RANGE_PICKER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a range picker renders as here, before it states anything of its own. */
export function injectDateRangePickerDefaults(): DateRangePickerDefaults {
  return inject(DATE_RANGE_PICKER_DEFAULTS);
}
