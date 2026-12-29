import { inject, InjectionToken } from '@angular/core';
import type { MenuSize } from '@slotted/angular/menu';
import { inheritDefaults } from '@slotted/core';

export type MenubarOrientation = 'horizontal' | 'vertical';

export interface MenubarDefaults {
  disabled: boolean;
  loop: boolean;
  orientation: MenubarOrientation;
  size: MenuSize;
  typeahead: boolean;
}

/**
 * A bar is horizontal, wraps at its ends and answers typeahead — the three the
 * pattern describes. `size` is the one an application usually states, and it
 * reaches every menu the bar opens.
 */
const FALLBACK: MenubarDefaults = {
  disabled: false,
  loop: true,
  orientation: 'horizontal',
  size: 'md',
  typeahead: true,
};

/**
 * The injection token that holds the defaults of every menubar; set them with
 * `provideMenubarDefaults`.
 */
export const MENUBAR_DEFAULTS = new InjectionToken<MenubarDefaults>('slotted menubar defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/** The decisions an application takes once, in its bootstrap. */
export function provideMenubarDefaults(defaults: Partial<MenubarDefaults>) {
  return {
    provide: MENUBAR_DEFAULTS,
    useFactory: (): MenubarDefaults =>
      inheritDefaults(
        inject(MENUBAR_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideMenubarDefaults` set at this injector, for a
 * component that wraps a menubar.
 */
export function injectMenubarDefaults(): MenubarDefaults {
  return inject(MENUBAR_DEFAULTS);
}
