import { inject, InjectionToken } from '@angular/core';
import type { Provider } from '@angular/core';
import type { CascaderCheckedStrategy, CascaderLayoutAxis } from '@slotted/core/cascader';
import { inheritDefaults } from '@slotted/core';

export type { CascaderCheckedStrategy, CascaderLayoutAxis };
export type CascaderSize = 'sm' | 'md' | 'lg';
export type CascaderVariant = 'outline' | 'subtle' | 'plain';
export type CascaderSelectionMode = 'single' | 'multiple';
export type CascaderExpandOn = 'press' | 'hover';
/** `auto` draws the tree in a bottom sheet on a phone; `popover` keeps it anchored on every screen. */
export type CascaderPresentation = 'popover' | 'auto';
/** A scalar for one choice, a list for many — the shape `tree` and `listbox` settled. */
export type CascaderValue = string | null | readonly string[];

/** Every decision an application takes once rather than per instance. */
export interface CascaderDefaults {
  size: CascaderSize;
  variant: CascaderVariant;
  fullWidth: boolean;
  layout: CascaderLayoutAxis;
  selectionMode: CascaderSelectionMode;
  selectable: 'leaf' | 'any';
  checkedStrategy: CascaderCheckedStrategy;
  expandOn: CascaderExpandOn;
  closeOnSelect: boolean;
  search: boolean;
  clearable: boolean;
  portal: boolean;
  presentation: CascaderPresentation;
  disabled: boolean;
  readOnly: boolean;
  required: boolean;
  invalid: boolean;
  separator: string;
  hoverDelay: number;
  maxColumns: number;
  maxCrumbs: number;
}

/** What a cascader renders as when neither it nor the application's defaults state it. */
export const CASCADER_FALLBACK: CascaderDefaults = {
  size: 'md',
  variant: 'outline',
  fullWidth: true,
  layout: 'auto',
  selectionMode: 'single',
  selectable: 'leaf',
  checkedStrategy: 'all',
  expandOn: 'press',
  closeOnSelect: true,
  search: false,
  clearable: true,
  portal: true,
  presentation: 'auto',
  disabled: false,
  readOnly: false,
  required: false,
  invalid: false,
  separator: '/',
  hoverDelay: 150,
  maxColumns: 3,
  maxCrumbs: 4,
};

/**
 * The injection token that holds the defaults of every cascader; set them with
 * `provideCascaderDefaults`.
 */
export const CASCADER_DEFAULTS = new InjectionToken<CascaderDefaults>('CASCADER_DEFAULTS', {
  providedIn: 'root',
  factory: () => CASCADER_FALLBACK,
});

/**
 * Sets every axis once, in the bootstrap or on a route. The words come from the
 * language in force (`provideSlotted`).
 */
export function provideCascaderDefaults(defaults: Partial<CascaderDefaults>): Provider {
  return {
    provide: CASCADER_DEFAULTS,
    useFactory: (): CascaderDefaults =>
      inheritDefaults(
        inject(CASCADER_DEFAULTS, { skipSelf: true, optional: true }),
        CASCADER_FALLBACK,
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideCascaderDefaults` set at this injector, for a
 * component that wraps a cascader.
 */
export function injectCascaderDefaults(): CascaderDefaults {
  return inject(CASCADER_DEFAULTS);
}
