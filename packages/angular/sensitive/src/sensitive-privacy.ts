import { inject, InjectionToken, signal } from '@angular/core';
import type { Signal, WritableSignal } from '@angular/core';

/** The privacy mode in force, and the means to change it from a switch. */
export interface SensitivePrivacy {
  readonly hidden: Signal<boolean>;
  setHidden(hidden: boolean): void;
}

/** Without a provider every value starts hidden, and there is no switch to change it. */
const HIDDEN: SensitivePrivacy = { hidden: signal(true).asReadonly(), setHidden: () => undefined };

/**
 * The injection token that holds whether sensitive values are hidden; set it
 * with `provideSensitivePrivacy` and read it with `injectSensitivePrivacy`.
 */
export const SENSITIVE_PRIVACY = new InjectionToken<SensitivePrivacy>('slotted sensitive privacy', {
  providedIn: 'root',
  factory: () => HIDDEN,
});

/**
 * One switch for every sensitive value below, as a banking app's eye hides
 * every balance. Turning it resets each value to the mode; a value revealed
 * on its own stays so until the mode changes again. Keeping the choice
 * between visits is the application's: it passes its own `hidden` signal and
 * stores it.
 */
export function provideSensitivePrivacy(options: { hidden?: WritableSignal<boolean> } = {}) {
  return {
    provide: SENSITIVE_PRIVACY,
    useFactory: (): SensitivePrivacy => {
      const hidden = options.hidden ?? signal(true);

      return { hidden: hidden.asReadonly(), setHidden: (next) => hidden.set(next) };
    },
  };
}

/** The privacy mode in force, for a switch that hides or shows every value at once. */
export function injectSensitivePrivacy(): SensitivePrivacy {
  return inject(SENSITIVE_PRIVACY);
}
