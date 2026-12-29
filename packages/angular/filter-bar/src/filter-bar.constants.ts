import { InjectionToken, inject } from '@angular/core';
import type { TemplateRef } from '@angular/core';
import type {
  FilterDescriptor,
  FilterGroup,
  FilterKind,
  FilterOperator,
} from '@slotted/core/filter';
import { inheritDefaults } from '@slotted/core';

export type FilterBarApply = 'live' | 'manual';
export type FilterBarSize = 'sm' | 'md' | 'lg';
export type FilterBarValueReason =
  'pointer' | 'keyboard' | 'clear' | 'remove' | 'select' | 'submit' | 'programmatic';
export type FilterBarQueryReason = 'keyboard' | 'clear' | 'submit' | 'programmatic';
export type FilterBarPresetReason = 'select' | 'clear' | 'programmatic';
export type FilterBarOpenReason =
  'pointer' | 'keyboard' | 'escape' | 'outsidePress' | 'dismiss' | 'submit' | 'programmatic';
export type FilterBarRevealedReason = 'pointer' | 'keyboard' | 'programmatic';
/**
 * How the bar edits its tree: the query `builder`, a `sheet` of one row per
 * field, or `auto`, the sheet in the compact size class and the builder above.
 */
export type FilterBarPresentation = 'builder' | 'sheet' | 'auto';
/** Whether the bar draws a chip per rule: `auto` draws none under the sheet. */
export type FilterBarChips = 'inline' | 'none' | 'auto';
/** Whether a field's options are in hand, on their way, or failed to arrive. */
export type FilterBarFieldStatus = 'ready' | 'loading' | 'error';

/** A value of a set field, with the word a reader sees for it. */
export interface FilterBarOption {
  value: string;
  label: string;
  /** A heading key: the sheet lists the options of one group together under it (`messages.groupLabels`). */
  group?: string;
  /** Muted words at the end of the option in the sheet's list: text, or a template of the consumer's. */
  context?: string | TemplateRef<unknown>;
  /** What the sheet's search compares besides the label. */
  searchText?: string;
}

/**
 * How a field shows in the sheet presentation. A domain control for the
 * field's own screen is an `ng-template[slFilterBarSheetEditor]` naming the
 * field, the way `slFilterBarOperand` replaces a builder operand.
 */
export interface FilterBarFieldSheet {
  /** Leaves the field out of the sheet. */
  hidden?: boolean;
  /** The row's place; rows without one keep the order of `fields`. */
  order?: number;
  /**
   * The one operator the sheet writes. Defaults to `anyOf` for a set,
   * `between` for a number, a day or a time, and the field's own default
   * operator for the rest.
   */
  operator?: FilterOperator;
  /** How the row writes one operand: a sum of money, a day. Defaults to the option's label, or the value. */
  format?: (value: unknown) => string;
}

/**
 * One field a listing can be filtered by. `key` is what a rule names and what
 * `read(row, field)` receives; `kind` decides the operators and the operand
 * control, which is the same decision `table`'s typed filters make.
 */
export interface FilterBarField {
  key: string;
  label: string;
  kind: FilterKind;
  /**
   * Drawn before the field's name on its chip and in the add menu: a glyph
   * name from `@slotted/core/glyph`, or a template of the consumer's.
   */
  icon?: string | TemplateRef<unknown>;
  /** Narrows the operators the kind offers. */
  operators?: readonly string[];
  /** The operator a new rule starts with. Defaults to the kind's. */
  defaultOperator?: string;
  /**
   * Always in sight: a dashed pill while it holds no condition, a chip in the
   * same place once it does.
   */
  pinned?: boolean;
  /**
   * A field that always holds a rule: Clear returns it to `defaultValue`
   * rather than to nothing, and a rule without an operand refuses to be
   * applied or removed. A required field is pinned whether or not it says so.
   */
  required?: boolean;
  defaultValue?: FilterDescriptor | null;
  /** A heading the add menu groups the field under. */
  section?: string;
  /** Whether the global query searches this field. */
  searchable?: boolean;
  /** The values a `set` field offers. */
  options?: readonly FilterBarOption[];
  /** A set field holds many values (`true`, the default: a checkbox list) or one (a radio list). */
  multiple?: boolean;
  /** How the field shows in the sheet presentation. */
  sheet?: FilterBarFieldSheet;
  /** The sheet's list draws placeholders while `loading`, and the failure with Try again on `error`. */
  status?: FilterBarFieldStatus;
  /** Asks for the options again, from the failure's Try again. */
  onRetry?: () => void;
  min?: number | string;
  max?: number | string;
  step?: number;
}

/** A saved view: a name and the tree it restores. */
export interface FilterBarPreset {
  key: string;
  label: string;
  value: FilterGroup | null;
}

/** The `apply` of a filter bar when nothing states it: `'live'`. */
export const FILTER_BAR_DEFAULT_APPLY: FilterBarApply = 'live';
/** The `size` of a filter bar when nothing states it: `'md'`. */
export const FILTER_BAR_DEFAULT_SIZE: FilterBarSize = 'md';
/** The `queryDelay` of a filter bar when nothing states it: 320. */
export const FILTER_BAR_DEFAULT_QUERY_DELAY = 320;
/** The `chipLimit` of a filter bar when nothing states it: 6. */
export const FILTER_BAR_DEFAULT_CHIP_LIMIT = 6;

export interface FilterBarDefaults {
  apply?: FilterBarApply;
  chipLimit?: number;
  queryDelay?: number;
  shortcut?: string | null;
  size?: FilterBarSize;
}

/**
 * The injection token that holds the defaults of every filter bar; set them
 * with `provideFilterBarDefaults`.
 */
export const FILTER_BAR_DEFAULTS_TOKEN = new InjectionToken<FilterBarDefaults>(
  'slotted filter-bar defaults',
  { providedIn: 'root', factory: (): FilterBarDefaults => ({}) },
);

/**
 * An application decides once how its bars apply, how long the query waits,
 * how many chips show, and which key reaches the search. A bar that states any
 * of those itself still wins. Its words come from the language in force
 * (`provideSlotted`).
 */
export function provideFilterBarDefaults(defaults: FilterBarDefaults) {
  return {
    provide: FILTER_BAR_DEFAULTS_TOKEN,
    useFactory: (): FilterBarDefaults =>
      inheritDefaults(
        inject(FILTER_BAR_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideFilterBarDefaults` set at this injector, for a
 * component that wraps a filter bar.
 */
export function injectFilterBarDefaults(): FilterBarDefaults {
  return inject(FILTER_BAR_DEFAULTS_TOKEN);
}
