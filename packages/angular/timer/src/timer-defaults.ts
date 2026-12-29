import { inject, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';
import type { TimerFormat } from '@slotted/core/timer';

/** What an application decides once for every timer it draws. */
export interface TimerDefaults {
  format: TimerFormat;
}

const FALLBACK: TimerDefaults = {
  format: 'digital',
};

/**
 * The injection token that holds the defaults of every timer; set them with
 * `provideTimerDefaults`.
 */
export const TIMER_DEFAULTS = new InjectionToken<TimerDefaults>('slotted timer defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application states once how its timers are written. A timer that states
 * its own format still wins, and a nested provider overrides only what it
 * names.
 */
export function provideTimerDefaults(defaults: Partial<TimerDefaults>) {
  return {
    provide: TIMER_DEFAULTS,
    useFactory: (): TimerDefaults =>
      inheritDefaults(
        inject(TIMER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** How a timer is written here before it states anything of its own. */
export function injectTimerDefaults(): TimerDefaults {
  return inject(TIMER_DEFAULTS);
}
