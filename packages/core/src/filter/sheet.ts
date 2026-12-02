/**
 * The model of the filter bar's sheet: one row per field, each row a screen
 * that edits one first-level rule with one operator.
 *
 * The sheet reads and writes the `FilterGroup` the builder edits, so a reader
 * moving between widths keeps one value. A tree the sheet cannot draw as rows
 * — a nested group, `or` over two rules or more, two rules for one field — is
 * shown read-only, and so is a rule whose operator or shape the field's screen
 * does not write. Clear is the one edit left on such a tree.
 *
 * Nothing here touches the DOM or a framework; both bindings draw these rows.
 */

import { createFilter } from '../collection/filter';
import { setFilter, normalizeFilter, type FilterDescriptor } from './descriptor';
import {
  emptyFilterGroup,
  fieldsOf,
  isFilterGroup,
  normalizeFilterGroup,
  ruleFor,
  withRuleFor,
  type FilterGroup,
} from './group';
import {
  defaultOperator,
  type FilterKind,
  type FilterOperator,
  type SetOperator,
} from './operators';

/** A value of a set field as the sheet lists it. */
export interface FilterSheetOption {
  readonly value: string;
  readonly label: string;
  /** The heading the option is listed under; options of one group are listed together. */
  readonly group?: string | undefined;
  /** What the search compares besides the label. */
  readonly searchText?: string | undefined;
}

/** What a field tells the sheet about itself. */
export interface FilterSheetSettings {
  /** Leaves the field out of the sheet. */
  readonly hidden?: boolean | undefined;
  /** The row's place; rows without one keep the order of `fields`. */
  readonly order?: number | undefined;
  /** The one operator the sheet writes for the field. */
  readonly operator?: FilterOperator | undefined;
  /** How the row writes one operand of the field: a sum of money, a day. */
  readonly format?: ((value: unknown) => string) | undefined;
}

/** The part of a filter bar field the sheet reads. */
export interface FilterSheetField {
  readonly key: string;
  readonly label: string;
  readonly kind: FilterKind;
  /** A set field holds many values (`true`, the default) or one. */
  readonly multiple?: boolean | undefined;
  readonly required?: boolean | undefined;
  readonly defaultValue?: FilterDescriptor | null | undefined;
  readonly defaultOperator?: string | undefined;
  readonly options?: readonly FilterSheetOption[] | undefined;
  readonly sheet?: FilterSheetSettings | undefined;
}

/** What a row's screen edits: the chosen values, the two ends of a range, or one value. */
export type FilterSheetOperand =
  | { readonly kind: 'values'; readonly values: readonly string[] }
  | { readonly kind: 'range'; readonly from: unknown; readonly to: unknown }
  | { readonly kind: 'value'; readonly value: unknown };

/** The screen a row opens: a list of the options, two ends side by side, or one control. */
export type FilterSheetScreen = 'list' | 'range' | 'value';

export interface FilterSheetRow<Field extends FilterSheetField = FilterSheetField> {
  readonly field: Field;
  readonly operator: FilterOperator;
  readonly screen: FilterSheetScreen;
  /** What the screen opens on: the rule's operand, or an empty one. */
  readonly operand: FilterSheetOperand;
  /** Whether the tree holds a condition on the field. */
  readonly set: boolean;
  /** Whether the row opens no screen, because the tree holds what its screen cannot write. */
  readonly readOnly: boolean;
  /** The first-level rule, which a read-only row describes. */
  readonly filter: FilterDescriptor | undefined;
}

export interface FilterSheetView<Field extends FilterSheetField = FilterSheetField> {
  readonly rows: readonly FilterSheetRow<Field>[];
  /** The tree is more than one rule per field joined by `and`: every row is read-only. */
  readonly readOnly: boolean;
}

/** The words a row's value is written with, in the language in force. */
export interface FilterSheetWords {
  /** A field with no condition: "All" for a list, "Any" for the rest. */
  readonly empty: (row: FilterSheetRow) => string;
  readonly atLeast: (value: string) => string;
  readonly atMost: (value: string) => string;
  readonly range: (from: string, to: string) => string;
  /** The first values and how many more there are. */
  readonly more: (values: string, count: number) => string;
  /** A read-only rule, in the sentence a chip writes. */
  readonly described: (row: FilterSheetRow) => string;
  /** A field the tree conditions in a nested group or under `or`. */
  readonly mixed: string;
}

export interface FilterSheetOptionGroup<Option extends FilterSheetOption = FilterSheetOption> {
  /** The heading, or `undefined` for options that name none. */
  readonly group: string | undefined;
  readonly options: readonly Option[];
}

/** A range's ends out of order (`reversed`), or one end of a range that needs both. */
export type FilterSheetRangeProblem = 'reversed' | 'incomplete';

/** The kinds whose sheet screen is a range by default. */
const RANGE_KINDS: ReadonlySet<FilterKind> = new Set(['number', 'date', 'time', 'datetime']);

/** The fields the sheet shows, in row order. */
export function filterSheetFields<Field extends FilterSheetField>(
  fields: readonly Field[],
): readonly Field[] {
  return fields
    .map((field, index) => ({ field, index, order: field.sheet?.order ?? index }))
    .filter(({ field }) => field.sheet?.hidden !== true)
    .sort((a, b) => a.order - b.order || a.index - b.index)
    .map(({ field }) => field);
}

/**
 * The operator the sheet writes for a field: its own `sheet.operator`, else
 * `anyOf` for a set, `between` for a number, a day or a time, else the field's
 * default operator.
 */
export function filterSheetOperator(field: FilterSheetField): FilterOperator {
  if (field.sheet?.operator) return field.sheet.operator;
  if (field.kind === 'set') return 'anyOf';
  if (RANGE_KINDS.has(field.kind)) return 'between';

  return (field.defaultOperator as FilterOperator | undefined) ?? defaultOperator(field.kind);
}

/** The rows of the sheet over a tree. */
export function readFilterSheet<Field extends FilterSheetField>(
  tree: FilterGroup | null | undefined,
  fields: readonly Field[],
): FilterSheetView<Field> {
  const shown = normalizeFilterGroup(tree);
  const readOnly = !isSheetTree(shown);
  const conditioned = new Set(fieldsOf(shown));
  const rows = filterSheetFields(fields).map((field) => {
    const operator = filterSheetOperator(field);
    const screen = screenOf(field, operator);
    const filter = ruleFor(shown, field.key);
    const operand = filter ? readOperand(field, operator, screen, filter) : null;

    return {
      field,
      filter,
      operand: operand ?? emptyOperand(screen),
      operator,
      readOnly: readOnly || (filter !== undefined && operand === null),
      screen,
      set: conditioned.has(field.key),
    };
  });

  return { readOnly, rows };
}

/** The words at the end of a row. */
export function filterSheetValueText(row: FilterSheetRow, words: FilterSheetWords): string {
  if (!row.set) return words.empty(row);
  if (row.filter === undefined) return words.mixed;
  if (row.readOnly) return words.described(row);

  const write = row.field.sheet?.format ?? ((value: unknown) => optionLabel(row.field, value));
  const { operand } = row;

  if (operand.kind === 'values') {
    const labels = operand.values.map(write);

    return labels.length > 2
      ? words.more(labels.slice(0, 2).join(', '), labels.length - 2)
      : labels.join(', ');
  }

  if (operand.kind === 'value') return write(operand.value);

  return rangeText(operand, write, words);
}

/**
 * The tree with the field's rule written from an operand. An empty operand —
 * no value chosen, no end given — removes the rule, and a required field goes
 * back to its default instead.
 */
export function writeFilterSheet(
  tree: FilterGroup | null | undefined,
  field: FilterSheetField,
  operand: FilterSheetOperand | null,
): FilterGroup {
  const filter = operand === null ? null : ruleOf(field, filterSheetOperator(field), operand);

  return withRuleFor(
    tree,
    field.key,
    filter ?? (field.required ? (field.defaultValue ?? null) : null),
  );
}

/**
 * The tree with every field the sheet shows cleared. A tree the sheet reads
 * as rows keeps the rules of hidden fields; any other tree is replaced whole,
 * because a hidden field's rule inside a group or under `or` means something
 * else once its neighbours are gone. Required fields return to their default.
 */
export function clearFilterSheet(
  tree: FilterGroup | null | undefined,
  fields: readonly FilterSheetField[],
): FilterGroup {
  const shown = normalizeFilterGroup(tree);

  if (isSheetTree(shown)) {
    return filterSheetFields(fields).reduce<FilterGroup>(
      (next, field) => writeFilterSheet(next, field, null),
      shown ?? emptyFilterGroup(),
    );
  }

  return fields
    .filter((field) => field.required && field.defaultValue)
    .reduce<FilterGroup>(
      (next, field) => withRuleFor(next, field.key, field.defaultValue ?? null),
      emptyFilterGroup(),
    );
}

/**
 * What keeps a range from being written: its ends out of order, or one end
 * missing where the kind has no one-sided operator. A number takes one end
 * alone, as "at least" or "at most"; a day, a time and a date-time take both.
 */
export function filterSheetRangeProblem(
  field: FilterSheetField,
  operand: FilterSheetOperand,
): FilterSheetRangeProblem | null {
  if (operand.kind !== 'range') return null;

  const from = present(operand.from);
  const to = present(operand.to);
  if (from && to) return compare(operand.from, operand.to) > 0 ? 'reversed' : null;
  if (from !== to && field.kind !== 'number') return 'incomplete';

  return null;
}

/**
 * The options under their headings, each heading where its first option
 * stands, narrowed to the ones whose label or `searchText` holds the query
 * the way the locale compares text.
 */
export function groupFilterSheetOptions<Option extends FilterSheetOption>(
  options: readonly Option[],
  query = '',
  locale?: string,
): readonly FilterSheetOptionGroup<Option>[] {
  const needle = query.trim();
  const { contains } = createFilter({ locale });
  const groups = new Map<string | undefined, Option[]>();

  for (const option of options) {
    const text = option.searchText ? `${option.label} ${option.searchText}` : option.label;
    if (needle !== '' && !contains(text, needle)) continue;

    const list = groups.get(option.group) ?? [];
    list.push(option);
    groups.set(option.group, list);
  }

  return [...groups].map(([group, listed]) => ({ group, options: listed }));
}

/** One rule per field, joined by `and`, with no group inside: the trees the sheet draws as rows. */
function isSheetTree(tree: FilterGroup | null): boolean {
  if (tree === null) return true;
  if (tree.rules.some(isFilterGroup)) return false;
  if (tree.join === 'or' && tree.rules.length > 1) return false;

  const keys = fieldsOf(tree);

  return new Set(keys).size === tree.rules.length;
}

function screenOf(field: FilterSheetField, operator: FilterOperator): FilterSheetScreen {
  if (field.kind === 'set') return 'list';

  return operator === 'between' ? 'range' : 'value';
}

function emptyOperand(screen: FilterSheetScreen): FilterSheetOperand {
  if (screen === 'list') return { kind: 'values', values: [] };
  if (screen === 'range') return { kind: 'range', from: null, to: null };

  return { kind: 'value', value: null };
}

/** The rule as its screen's operand, or `null` when the screen cannot write it. */
function readOperand(
  field: FilterSheetField,
  operator: FilterOperator,
  screen: FilterSheetScreen,
  filter: FilterDescriptor,
): FilterSheetOperand | null {
  const [condition, second] = filter.conditions;
  if (filter.kind !== field.kind || condition === undefined || second !== undefined) return null;

  if (screen === 'list') {
    const values = condition.value as readonly string[];
    const single = field.multiple === false && values.length !== 1;

    return condition.operator !== operator || single ? null : { kind: 'values', values };
  }

  if (screen === 'value') {
    return condition.operator === operator ? { kind: 'value', value: condition.value } : null;
  }

  if (condition.operator === 'between') {
    return { kind: 'range', from: condition.value, to: condition.end };
  }

  if (field.kind !== 'number') return null;
  if (condition.operator === 'greaterThanOrEqual') {
    return { kind: 'range', from: condition.value, to: null };
  }

  return condition.operator === 'lessThanOrEqual'
    ? { kind: 'range', from: null, to: condition.value }
    : null;
}

/** The rule an operand writes, or `null` for an operand with nothing in it. */
function ruleOf(
  field: FilterSheetField,
  operator: FilterOperator,
  operand: FilterSheetOperand,
): FilterDescriptor | null {
  if (operand.kind === 'values') {
    return operand.values.length === 0 ? null : setFilter(operand.values, operator as SetOperator);
  }

  if (operand.kind === 'value') {
    return present(operand.value) ? ruleWith(field, operator, operand.value) : null;
  }

  const from = present(operand.from);
  const to = present(operand.to);
  if (from && to) return ruleWith(field, 'between', operand.from, operand.to);
  if (field.kind !== 'number') return null;
  if (from) return ruleWith(field, 'greaterThanOrEqual', operand.from);

  return to ? ruleWith(field, 'lessThanOrEqual', operand.to) : null;
}

function ruleWith(
  field: FilterSheetField,
  operator: FilterOperator,
  value: unknown,
  end?: unknown,
): FilterDescriptor | null {
  const written = end === undefined ? { operator, value } : { end, operator, value };

  return normalizeFilter({
    conditions: [written],
    join: 'and',
    kind: field.kind,
  } as unknown as FilterDescriptor);
}

function rangeText(
  operand: Extract<FilterSheetOperand, { kind: 'range' }>,
  write: (value: unknown) => string,
  words: FilterSheetWords,
): string {
  const from = present(operand.from);
  const to = present(operand.to);

  if (from && to) {
    return compare(operand.from, operand.to) === 0
      ? write(operand.from)
      : words.range(write(operand.from), write(operand.to));
  }

  return from ? words.atLeast(write(operand.from)) : words.atMost(write(operand.to));
}

function optionLabel(field: FilterSheetField, value: unknown): string {
  return field.options?.find((option) => option.value === value)?.label ?? String(value);
}

function present(value: unknown): boolean {
  if (value === null || value === undefined || value === '') return false;

  return typeof value !== 'number' || Number.isFinite(value);
}

/** Numbers by size; ISO days and times as text, which orders them by time. */
function compare(a: unknown, b: unknown): number {
  if (typeof a === 'number' && typeof b === 'number') return a - b;

  return String(a) < String(b) ? -1 : Number(String(a) > String(b));
}
