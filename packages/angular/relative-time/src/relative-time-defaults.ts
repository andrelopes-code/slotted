import { inject, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';
import type { RelativeTimeNumeric, RelativeTimeStyle } from '@slotted/core/date';

export type { RelativeTimeInput, RelativeTimeNumeric, RelativeTimeStyle } from '@slotted/core/date';

/** What an application decides once for every instant it draws. */
export interface RelativeTimeDefaults {
  /** How long the words are: "3 hours ago", "3 hr. ago", "3h ago". */
  format: RelativeTimeStyle;
  numeric: RelativeTimeNumeric;
  /** Days after which the date itself is written; `null` never writes it. */
  absoluteAfter: number | null;
  live: boolean;
  /** The zone dates are written in; the runtime's when absent. */
  timeZone: string | undefined;
}

const FALLBACK: RelativeTimeDefaults = {
  format: 'long',
  numeric: 'auto',
  absoluteAfter: 7,
  live: true,
  timeZone: undefined,
};

/**
 * The injection token that holds the defaults of every relative time; set them
 * with `provideRelativeTimeDefaults`.
 */
export const RELATIVE_TIME_DEFAULTS = new InjectionToken<RelativeTimeDefaults>(
  'slotted relative-time defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application states once how its instants are written. An instant that
 * states any of it itself still wins, and a nested provider overrides only
 * what it names.
 */
export function provideRelativeTimeDefaults(defaults: Partial<RelativeTimeDefaults>) {
  return {
    provide: RELATIVE_TIME_DEFAULTS,
    useFactory: (): RelativeTimeDefaults =>
      inheritDefaults(
        inject(RELATIVE_TIME_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What an instant draws here before it states anything of its own. */
export function injectRelativeTimeDefaults(): RelativeTimeDefaults {
  return inject(RELATIVE_TIME_DEFAULTS);
}
