import { inject, InjectionToken } from '@angular/core';
import { inheritDefaults } from '@slotted/core';
import type { ChangeRequest } from '@slotted/core/state';

export type TabBarSize = 'sm' | 'md' | 'lg';

/** `band` runs from edge to edge; `floating` is a capsule clear of the edges. */
export type TabBarVariant = 'band' | 'floating';

/**
 * `sticky` is the last element of what scrolls and takes its own room at the
 * end of the content; `fixed` holds at the bottom of the viewport wherever it
 * is written; `static` is a row of the application's own layout.
 */
export type TabBarPosition = 'sticky' | 'fixed' | 'static';

/** Why the current destination moved. */
export type TabBarValueReason = Extract<
  ChangeRequest<unknown>['reason'],
  'pointer' | 'keyboard' | 'programmatic'
>;

/** Why the sheet under the last item opened or closed. */
export type TabBarOpenReason = Extract<
  ChangeRequest<unknown>['reason'],
  | 'pointer'
  | 'keyboard'
  | 'select'
  | 'dismiss'
  | 'escape'
  | 'outsidePress'
  | 'back'
  | 'programmatic'
>;

export type TabBarValueRequest = ChangeRequest<string | null>;
export type TabBarOpenRequest = ChangeRequest<boolean>;

/** What an application sets once for every bar under it. */
export interface TabBarDefaults {
  hideOnScroll: boolean;
  material: boolean;
  position: TabBarPosition;
  size: TabBarSize;
  variant: TabBarVariant;
}

/** The contract's defaults. */
export const TAB_BAR_FALLBACK: TabBarDefaults = {
  hideOnScroll: false,
  material: false,
  position: 'sticky',
  size: 'md',
  variant: 'band',
};

/**
 * The injection token that holds the defaults of every tab bar; set them with
 * `provideTabBarDefaults`.
 */
export const TAB_BAR_DEFAULTS = new InjectionToken<TabBarDefaults>('slotted tab-bar defaults', {
  providedIn: 'root',
  factory: () => TAB_BAR_FALLBACK,
});

/** An application decides once how its bar looks and behaves. A bar that states an input itself still wins. */
export function provideTabBarDefaults(defaults: Partial<TabBarDefaults>) {
  return {
    provide: TAB_BAR_DEFAULTS,
    useFactory: (): TabBarDefaults =>
      inheritDefaults(
        inject(TAB_BAR_DEFAULTS, { skipSelf: true, optional: true }),
        TAB_BAR_FALLBACK,
        defaults,
      ),
  };
}

/** What a bar renders as here, before it states anything of its own. */
export function injectTabBarDefaults(): TabBarDefaults {
  return inject(TAB_BAR_DEFAULTS);
}
