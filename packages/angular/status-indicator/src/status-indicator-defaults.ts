import { inject, InjectionToken } from '@angular/core';
import { inheritDefaults } from '@slotted/core';

import type {
  StatusIndicatorLive,
  StatusIndicatorMark,
  StatusIndicatorSize,
} from './status-indicator.constants';

/**
 * What every status in an application looks like before any one of them states
 * anything of its own. The six words come from the language in force
 * (`provideSlotted`).
 */
export interface StatusIndicatorDefaults {
  live?: StatusIndicatorLive;
  mark?: StatusIndicatorMark;
  size?: StatusIndicatorSize;
}

/**
 * The injection token that holds the defaults of every status indicator; set
 * them with `provideStatusIndicatorDefaults`.
 */
export const STATUS_INDICATOR_DEFAULTS_TOKEN = new InjectionToken<StatusIndicatorDefaults>(
  'slotted status indicator defaults',
  { providedIn: 'root', factory: (): StatusIndicatorDefaults => ({}) },
);

/**
 * An application decides once how its statuses are marked, how large they are
 * and whether they announce. An indicator that states any of those still wins:
 * an explicit input is never overridden by the token.
 */
export function provideStatusIndicatorDefaults(defaults: StatusIndicatorDefaults) {
  return {
    provide: STATUS_INDICATOR_DEFAULTS_TOKEN,
    useFactory: (): StatusIndicatorDefaults =>
      inheritDefaults(
        inject(STATUS_INDICATOR_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideStatusIndicatorDefaults` set at this injector, for
 * a component that wraps a status indicator.
 */
export function injectStatusIndicatorDefaults(): StatusIndicatorDefaults {
  return inject(STATUS_INDICATOR_DEFAULTS_TOKEN);
}
