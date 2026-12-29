import { InjectionToken, inject } from '@angular/core';
import type { StepOrientation } from '@slotted/core/steps';
import { inheritDefaults } from '@slotted/core';

export type StepperOrientation = StepOrientation;
export type StepperLabelPlacement = 'end' | 'bottom';
/** What a step header is: a control, a destination, or neither. */
export type StepperNavigation = 'button' | 'link' | 'none';
export type StepperStepReason = 'pointer' | 'keyboard' | 'programmatic';

/** The `orientation` of a stepper when nothing states it: `'horizontal'`. */
export const STEPPER_DEFAULT_ORIENTATION: StepperOrientation = 'horizontal';
/** The `labelPlacement` of a stepper when nothing states it: `'end'`. */
export const STEPPER_DEFAULT_LABEL_PLACEMENT: StepperLabelPlacement = 'end';
/** The `navigation` of a stepper when nothing states it: `'button'`. */
export const STEPPER_DEFAULT_NAVIGATION: StepperNavigation = 'button';

export interface StepperDefaults {
  labelPlacement?: StepperLabelPlacement;
  linear?: boolean;
  navigation?: StepperNavigation;
  orientation?: StepperOrientation;
}

/**
 * The injection token that holds the defaults of every stepper; set them with
 * `provideStepperDefaults`.
 */
export const STEPPER_DEFAULTS_TOKEN = new InjectionToken<StepperDefaults>(
  'slotted stepper defaults',
  { providedIn: 'root', factory: (): StepperDefaults => ({}) },
);

/**
 * An application decides once which way its flows run, where the labels sit,
 * whether a header can be pressed, and whether the order is enforced. A
 * stepper that states any of those itself still wins: an explicit input is
 * never overridden by the token. Its words come from the language in force
 * (`provideSlotted`).
 */
export function provideStepperDefaults(defaults: StepperDefaults) {
  return {
    provide: STEPPER_DEFAULTS_TOKEN,
    useFactory: (): StepperDefaults =>
      inheritDefaults(
        inject(STEPPER_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideStepperDefaults` set at this injector, for a
 * component that wraps a stepper.
 */
export function injectStepperDefaults(): StepperDefaults {
  return inject(STEPPER_DEFAULTS_TOKEN);
}
