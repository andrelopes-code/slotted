import { inject, Injectable, InjectionToken } from '@angular/core';

import { inheritDefaults } from '@slotted/core';

export type TrackerSize = 'sm' | 'md' | 'lg';

/** What an application decides once for every tracker it draws. */
export interface TrackerDefaults {
  size: TrackerSize;
}

const FALLBACK: TrackerDefaults = {
  size: 'md',
};

/**
 * The injection token that holds the defaults of every tracker; set them with
 * `provideTrackerDefaults`.
 */
export const TRACKER_DEFAULTS = new InjectionToken<TrackerDefaults>('slotted tracker defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application states once how its trackers are drawn. A tracker that
 * states its own size still wins, and a nested provider overrides only what
 * it names.
 */
export function provideTrackerDefaults(defaults: Partial<TrackerDefaults>) {
  return {
    provide: TRACKER_DEFAULTS,
    useFactory: (): TrackerDefaults =>
      inheritDefaults(
        inject(TRACKER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/** How a tracker is drawn here before it states anything of its own. */
export function injectTrackerDefaults(): TrackerDefaults {
  return inject(TRACKER_DEFAULTS);
}

/** Identifiers for the label and summary of each tracker on the page. */
@Injectable({ providedIn: 'root' })
export class SlTrackerIdFactory {
  private count = 0;

  next() {
    this.count += 1;

    return `slotted-tracker-${this.count}`;
  }
}
