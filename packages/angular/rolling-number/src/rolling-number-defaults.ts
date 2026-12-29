import { inject, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';
import type { RollingTrend } from '@slotted/core/rolling-number';

export type { RollingTrend } from '@slotted/core/rolling-number';

/** What an application decides once for every rolling number it draws. */
export interface RollingNumberDefaults {
  /** The options of `Intl.NumberFormat`: a currency, a percent, the fraction digits. */
  format: Intl.NumberFormatOptions | undefined;
  /** The direction the digits roll: by the sign of the change, or always one way. */
  trend: RollingTrend;
  /** `false` replaces the digits without rolling them. */
  animated: boolean;
}

const FALLBACK: RollingNumberDefaults = {
  format: undefined,
  trend: 'auto',
  animated: true,
};

/**
 * The injection token that holds the defaults of every rolling number; set them
 * with `provideRollingNumberDefaults`.
 */
export const ROLLING_NUMBER_DEFAULTS = new InjectionToken<RollingNumberDefaults>(
  'slotted rolling-number defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application states once how its rolling numbers are formatted and move.
 * A number that states any of it itself still wins, and a nested provider
 * overrides only what it names.
 */
export function provideRollingNumberDefaults(defaults: Partial<RollingNumberDefaults>) {
  return {
    provide: ROLLING_NUMBER_DEFAULTS,
    useFactory: (): RollingNumberDefaults =>
      inheritDefaults(
        inject(ROLLING_NUMBER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** What a rolling number draws here before it states anything of its own. */
export function injectRollingNumberDefaults(): RollingNumberDefaults {
  return inject(ROLLING_NUMBER_DEFAULTS);
}
