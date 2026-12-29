import { inject, InjectionToken } from '@angular/core';
import type { PlainDate } from '@slotted/core/date';
import { inheritDefaults } from '@slotted/core';

/** Where the surface opens, before the positioner has read the room. */
export type DatePickerPlacement =
  'bottom-start' | 'bottom' | 'bottom-end' | 'top-start' | 'top' | 'top-end';

/** `auto` is a bottom sheet on a phone, a touch screen of 480px or less; `popover` stays anchored there too. */
export type DatePickerPresentation = 'auto' | 'popover';

export type DatePickerSize = 'sm' | 'md' | 'lg';
export type DatePickerVariant = 'outline' | 'subtle' | 'plain';
export type DatePickerCalendar = 'gregory';

export interface DatePickerDefaults {
  calendar: DatePickerCalendar;
  /** Whether the panel keeps a draft until Apply. Unset, only a run or a set does. */
  confirm: boolean | undefined;
  placement: DatePickerPlacement;
  presentation: DatePickerPresentation;
  size: DatePickerSize;
  timeZone: string | undefined;
  /** The day it is, stated by the application. Unset, the clock answers in `timeZone`. */
  today: PlainDate | undefined;
  variant: DatePickerVariant;
}

const FALLBACK: DatePickerDefaults = {
  calendar: 'gregory',
  confirm: undefined,
  placement: 'bottom-start',
  presentation: 'auto',
  size: 'md',
  timeZone: undefined,
  today: undefined,
  variant: 'outline',
};

/**
 * The injection token that holds the defaults of every date picker; set them
 * with `provideDatePickerDefaults`.
 */
export const DATE_PICKER_DEFAULTS = new InjectionToken<DatePickerDefaults>(
  'slotted date picker defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application decides once which zone answers "today" and where its
 * surfaces open — rather than repeating the same inputs on every picker in a
 * form. The locale that writes its dates and the trigger's names come from the
 * language in force (`provideSlotted`).
 */
export function provideDatePickerDefaults(defaults: Partial<DatePickerDefaults>) {
  return {
    provide: DATE_PICKER_DEFAULTS,
    useFactory: (): DatePickerDefaults =>
      inheritDefaults(
        inject(DATE_PICKER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a date picker renders as here, before it states anything of its own. */
export function injectDatePickerDefaults(): DatePickerDefaults {
  return inject(DATE_PICKER_DEFAULTS);
}
