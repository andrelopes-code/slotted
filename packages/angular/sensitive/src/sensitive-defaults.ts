import { inject, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';

/**
 * `toggle` reveals on a press of the mask and hides on the next; `hold`
 * reveals while held; `none` leaves it to the privacy mode or the application.
 */
export type SensitiveReveal = 'toggle' | 'hold' | 'none';

/** What an application decides once for every sensitive value it draws. */
export interface SensitiveDefaults {
  reveal: SensitiveReveal;
  /** Milliseconds after which a revealed value hides again; `null` never. */
  hideAfter: number | null;
}

const FALLBACK: SensitiveDefaults = {
  reveal: 'toggle',
  hideAfter: null,
};

/**
 * The injection token that holds the defaults of every sensitive; set them with
 * `provideSensitiveDefaults`.
 */
export const SENSITIVE_DEFAULTS = new InjectionToken<SensitiveDefaults>(
  'slotted sensitive defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application states once how its sensitive values are revealed. A value
 * that states any of it itself still wins, and a nested provider overrides
 * only what it names.
 */
export function provideSensitiveDefaults(defaults: Partial<SensitiveDefaults>) {
  return {
    provide: SENSITIVE_DEFAULTS,
    useFactory: (): SensitiveDefaults =>
      inheritDefaults(
        inject(SENSITIVE_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** How a sensitive value is revealed here before it states anything of its own. */
export function injectSensitiveDefaults(): SensitiveDefaults {
  return inject(SENSITIVE_DEFAULTS);
}
