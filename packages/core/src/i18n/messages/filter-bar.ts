import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `filter-bar` writes on its own. */
export interface FilterBarMessages {
  readonly add: Message;
  /** The sheet's word for a field with no condition: a list reads all of it, any other field any value. */
  readonly anyValue: Message<{ field: string; key: string; kind: string }>;
  /** The first option of a sheet's list, chosen while the field holds no value. */
  readonly allOption: Message<{ field: string; key: string }>;
  readonly addGroup: Message;
  readonly addRule: Message;
  readonly appliedCount: Message<{ count: number; filters: string }>;
  readonly apply: Message;
  readonly bar: Message;
  readonly builder: Message;
  readonly cancel: Message;
  readonly clear: Message;
  readonly cleared: Message;
  readonly clearedTo: Message<{ filters: string }>;
  readonly clearRule: Message;
  readonly clearSearch: Message;
  readonly condition: Message<{ operator: string; value: string }>;
  readonly count: Message<{ count: number; total: number }>;
  readonly countOnly: Message<{ count: number }>;
  readonly done: Message;
  readonly field: Message;
  readonly filters: Message;
  readonly from: Message;
  /** The heading of a group of options, by the `group` key the options name; a key with no entry is its own heading. */
  readonly groupLabels: { readonly [group: string]: Message };
  readonly incomplete: Message<{ rule: string }>;
  readonly joins: {
    readonly and: Message;
    readonly or: Message;
  };
  readonly less: Message;
  readonly loadFailed: Message<{ field: string }>;
  readonly match: Message;
  readonly matchAll: Message;
  readonly matchAny: Message;
  readonly matches: Message<{ join: string }>;
  readonly more: Message<{ count: number }>;
  readonly moreValues: Message<{ values: string; count: number }>;
  readonly noMatch: Message<{ field: string; query: string }>;
  readonly noValue: Message;
  readonly operator: Message;
  readonly operators: {
    readonly after: Message;
    readonly anyOf: Message;
    readonly before: Message;
    readonly between: Message;
    readonly contains: Message;
    readonly empty: Message;
    readonly endsWith: Message;
    readonly equals: Message;
    readonly greaterThan: Message;
    readonly greaterThanOrEqual: Message;
    readonly is: Message;
    readonly isNot: Message;
    readonly lessThan: Message;
    readonly lessThanOrEqual: Message;
    readonly noneOf: Message;
    readonly notContains: Message;
    readonly notEmpty: Message;
    readonly notEquals: Message;
    readonly startsWith: Message;
  };
  readonly preset: Message;
  readonly presetNone: Message;
  readonly readOnly: Message;
  readonly remove: Message<{ name: string }>;
  readonly removed: Message<{ field: string }>;
  readonly removeGroup: Message;
  readonly removeRule: Message;
  readonly required: Message<{ field: string }>;
  readonly reset: Message;
  readonly retry: Message;
  readonly rule: Message<{ field: string; condition: string }>;
  readonly savePreset: Message;
  readonly search: Message;
  readonly sheetAtLeast: Message<{ value: string }>;
  readonly sheetAtMost: Message<{ value: string }>;
  readonly sheetBack: Message;
  readonly sheetClear: Message;
  readonly sheetIncomplete: Message<{ from: string; to: string }>;
  readonly sheetLocked: Message;
  readonly sheetMixed: Message;
  readonly sheetMore: Message;
  readonly sheetRange: Message<{ from: string; to: string }>;
  readonly sheetRemove: Message;
  readonly sheetReversed: Message<{ from: string; to: string }>;
  readonly sheetSearch: Message<{ field: string }>;
  readonly sheetShow: Message;
  readonly sheetShowCount: Message<{ count: number }>;
  readonly sheetTitle: Message;
  readonly summary: Message<{ count: number }>;
  readonly to: Message;
  readonly unknownField: Message<{ field: string }>;
  readonly value: Message;
  readonly where: Message;
}

export const en: FilterBarMessages = {
  add: 'Add filter',
  allOption: 'All',
  anyValue: '{kind, select, set {All} other {Any}}',
  addGroup: 'Add group',
  addRule: 'Add rule',
  appliedCount: '{count, plural, one {# filter applied} other {# filters applied}}: {filters}',
  apply: 'Apply',
  bar: 'Filter',
  builder: 'Filters',
  cancel: 'Cancel',
  clear: 'Clear all',
  cleared: 'Filters cleared',
  clearedTo: 'Filters cleared. {filters}',
  clearRule: 'Clear',
  clearSearch: 'Clear search',
  condition: '{operator} {value}',
  count: '{count} of {total}',
  countOnly: '{count}',
  done: 'Done',
  field: 'Field',
  filters: 'Filters',
  from: 'From',
  groupLabels: {},
  incomplete: '{rule}, incomplete',
  joins: {
    and: 'and',
    or: 'or',
  },
  less: 'Show less',
  loadFailed: '{field} could not be loaded',
  match: 'Match',
  matchAll: 'All',
  matchAny: 'Any',
  matches: 'Match {join} of the following',
  more: '+{count} more',
  moreValues: '{values} +{count}',
  noMatch: 'Nothing matches “{query}”',
  noValue: 'Select value',
  operator: 'Operator',
  operators: {
    after: 'after',
    anyOf: 'any of',
    before: 'before',
    between: 'between',
    contains: 'contains',
    empty: 'is empty',
    endsWith: 'ends with',
    equals: 'equals',
    greaterThan: 'greater than',
    greaterThanOrEqual: 'at least',
    is: 'is',
    isNot: 'is not',
    lessThan: 'less than',
    lessThanOrEqual: 'at most',
    noneOf: 'none of',
    notContains: 'does not contain',
    notEmpty: 'is not empty',
    notEquals: 'does not equal',
    startsWith: 'starts with',
  },
  preset: 'Saved view',
  presetNone: 'No saved view',
  readOnly: 'Read only',
  remove: 'Remove {name}',
  removed: '{field} filter removed',
  removeGroup: 'Remove group',
  removeRule: 'Remove rule',
  required: '{field} needs a value',
  reset: 'Reset',
  retry: 'Try again',
  rule: '{field}: {condition}',
  savePreset: 'Save as view…',
  search: 'Search',
  sheetAtLeast: 'At least {value}',
  sheetAtMost: 'At most {value}',
  sheetBack: 'Back to filters',
  sheetClear: 'Clear',
  sheetIncomplete: 'Enter both {from} and {to}',
  sheetLocked: 'These filters can only be cleared here',
  sheetMixed: 'Several conditions',
  sheetMore: 'More options',
  sheetRange: '{from} – {to}',
  sheetRemove: 'Remove',
  sheetReversed: '{to} must not be below {from}',
  sheetSearch: 'Search {field}',
  sheetShow: 'Show results',
  sheetShowCount: '{count, plural, one {Show # result} other {Show # results}}',
  sheetTitle: 'Filters',
  summary: '{count, plural, =0 {Filters} other {Filters (#)}}',
  to: 'To',
  unknownField: 'Unknown field {field}',
  value: 'Value',
  where: 'Where',
};

/**
 * The words `filter-bar` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const filterBarMessages: MessageFamily<'filterBar', FilterBarMessages> = {
  name: 'filterBar',
  base: en,
};
