import { inject, InjectionToken } from '@angular/core';
import type { MessageScrollerPosition } from '@slotted/core/message-scroller';
import { inheritDefaults } from '@slotted/core';

export interface MessageScrollerDefaults {
  follow: boolean;
  defaultPosition: MessageScrollerPosition;
  peek: number;
  scrollMargin: number;
}

const FALLBACK: MessageScrollerDefaults = {
  follow: false,
  defaultPosition: 'last-anchor',
  peek: 64,
  scrollMargin: 0,
};

/**
 * The injection token that holds the defaults of every message scroller; set
 * them with `provideMessageScrollerDefaults`.
 */
export const MESSAGE_SCROLLER_DEFAULTS = new InjectionToken<MessageScrollerDefaults>(
  'slotted message-scroller defaults',
  { providedIn: 'root', factory: () => FALLBACK },
);

/**
 * An application decides once whether its conversations follow a reply,
 * where a saved one opens, and how much of the previous turn stays in view.
 * A scroller that states any of them wins. Its words come from the language
 * in force (`provideSlotted`).
 */
export function provideMessageScrollerDefaults(defaults: Partial<MessageScrollerDefaults>) {
  return {
    provide: MESSAGE_SCROLLER_DEFAULTS,
    useFactory: (): MessageScrollerDefaults =>
      inheritDefaults(
        inject(MESSAGE_SCROLLER_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideMessageScrollerDefaults` set at this injector, for
 * a component that wraps a message scroller.
 */
export function injectMessageScrollerDefaults(): MessageScrollerDefaults {
  return inject(MESSAGE_SCROLLER_DEFAULTS);
}
