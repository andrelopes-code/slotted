import { describe, expect, it } from 'vitest';

import { setFilter } from './descriptor';
import type { FilterDescriptor } from './descriptor';
import { ruleFor } from './group';
import type { FilterGroup } from './group';
import {
  clearFilterSheet,
  filterSheetFields,
  filterSheetOperator,
  filterSheetRangeProblem,
  filterSheetValueText,
  groupFilterSheetOptions,
  readFilterSheet,
  writeFilterSheet,
} from './sheet';
import type { FilterSheetField, FilterSheetRow, FilterSheetWords } from './sheet';

describe('filterSheetFields', () => {
  it('leaves hidden fields out and orders the rest by sheet.order, then by their place', () => {
    const fields = [
      { key: 'a', kind: 'text', label: 'A' },
      { key: 'b', kind: 'text', label: 'B', sheet: { hidden: true } },
      { key: 'c', kind: 'text', label: 'C', sheet: { order: -1 } },
      { key: 'd', kind: 'text', label: 'D' },
    ] satisfies FilterSheetField[];

    const keys = filterSheetFields(fields).map((field) => field.key);

    expect(keys).toEqual(['c', 'a', 'd']);
  });
});

describe('filterSheetOperator', () => {
  it.each(TABLE_OPERATORS)('writes %s for %j', (operator, field) => {
    expect(filterSheetOperator(field)).toBe(operator);
  });
});

describe('readFilterSheet', () => {
  it('reads an empty tree as one empty row per field, each on its screen', () => {
    const view = readFilterSheet(null, FIELDS);

    expect(view.readOnly).toBe(false);
    expect(view.rows.map((row) => [row.field.key, row.screen, row.set, row.readOnly])).toEqual([
      ['account', 'list', false, false],
      ['tag', 'list', false, false],
      ['amount', 'range', false, false],
      ['name', 'value', false, false],
    ]);
    expect(view.rows[0]!.operand).toEqual({ kind: 'values', values: [] });
    expect(view.rows[2]!.operand).toEqual({ from: null, kind: 'range', to: null });
  });

  it('reads one rule per field as each row’s operand', () => {
    const tree = and(
      { field: 'account', filter: setFilter(['a2']) },
      { field: 'amount', filter: number('greaterThanOrEqual', 5) },
    );

    const [account, , amount] = readFilterSheet(tree, FIELDS).rows;

    expect(account!.operand).toEqual({ kind: 'values', values: ['a2'] });
    expect(account!.set).toBe(true);
    expect(amount!.operand).toEqual({ from: 5, kind: 'range', to: null });
    expect(amount!.readOnly).toBe(false);
  });

  it.each(LOCKED_ROWS)('makes a row read-only for %s', (_, filter) => {
    const tree = and({ field: filter.kind === 'set' ? 'account' : 'amount', filter });

    const view = readFilterSheet(tree, FIELDS);
    const row = view.rows.find((each) => each.set)!;

    expect(view.readOnly).toBe(false);
    expect(row.readOnly).toBe(true);
  });

  it.each(LOCKED_TREES)('makes every row read-only for %s', (_, tree) => {
    const view = readFilterSheet(tree, FIELDS);

    expect(view.readOnly).toBe(true);
    expect(view.rows.every((row) => row.readOnly)).toBe(true);
    expect(view.rows.find((row) => row.field.key === 'tag')!.set).toBe(true);
  });
});

describe('filterSheetValueText', () => {
  it.each(VALUE_TEXTS)('writes %s', (_, tree, key, text) => {
    const row = readFilterSheet(tree, FIELDS).rows.find((each) => each.field.key === key)!;

    expect(filterSheetValueText(row, WORDS)).toBe(text);
  });

  it('writes an operand through the field’s sheet.format', () => {
    const field = { ...AMOUNT, sheet: { format: (value: unknown) => `$${String(value)}` } };
    const tree = and({ field: 'amount', filter: number('between', 1, 2) });

    const [row] = readFilterSheet(tree, [field]).rows;

    expect(filterSheetValueText(row!, WORDS)).toBe('$1 – $2');
  });
});

describe('writeFilterSheet', () => {
  it('writes chosen values on the field’s operator, and removes the rule when none is left', () => {
    const written = writeFilterSheet(null, ACCOUNT, { kind: 'values', values: ['a1'] });
    const removed = writeFilterSheet(written, ACCOUNT, { kind: 'values', values: [] });

    expect(written).toEqual(and({ field: 'account', filter: setFilter(['a1']) }));
    expect(removed).toEqual({ join: 'and', rules: [] });
  });

  it.each(RANGES)('writes the range %j as %j', (operand, filter) => {
    const written = writeFilterSheet(null, AMOUNT, { kind: 'range', ...operand });

    expect(ruleFor(written, 'amount') ?? null).toEqual(filter);
  });

  it('writes one value on the field’s operator', () => {
    const written = writeFilterSheet(null, NAME, { kind: 'value', value: 'ann' });

    expect(written).toEqual(
      and({
        field: 'name',
        filter: { conditions: [{ operator: 'contains', value: 'ann' }], join: 'and', kind: 'text' },
      }),
    );
  });

  it('puts a required field back to its default instead of removing it', () => {
    const fallback = setFilter(['t1']);
    const required = { ...TAG, defaultValue: fallback, required: true };

    const written = writeFilterSheet(null, required, null);

    expect(written).toEqual(and({ field: 'tag', filter: fallback }));
  });

  it('keeps the place of a rule it rewrites, and every other rule', () => {
    const tree = and(
      { field: 'tag', filter: setFilter(['t1']) },
      { field: 'name', filter: text('ann') },
    );

    const written = writeFilterSheet(tree, TAG, { kind: 'values', values: ['t2'] });

    expect(written.rules.map((rule) => ('field' in rule ? rule.field : null))).toEqual([
      'tag',
      'name',
    ]);
  });
});

describe('clearFilterSheet', () => {
  it('clears the fields the sheet shows and keeps a hidden field’s rule', () => {
    const hidden = { ...NAME, sheet: { hidden: true } };
    const tree = and(
      { field: 'tag', filter: setFilter(['t1']) },
      { field: 'name', filter: text('ann') },
    );

    const cleared = clearFilterSheet(tree, [ACCOUNT, TAG, hidden]);

    expect(cleared).toEqual(and({ field: 'name', filter: text('ann') }));
  });

  it('replaces a tree it cannot show with the required defaults', () => {
    const fallback = setFilter(['t1']);
    const fields = [ACCOUNT, { ...TAG, defaultValue: fallback, required: true }];

    const cleared = clearFilterSheet(LOCKED_TREES[0]![1], fields);

    expect(cleared).toEqual(and({ field: 'tag', filter: fallback }));
  });
});

describe('filterSheetRangeProblem', () => {
  it.each(RANGE_PROBLEMS)('reads %j on a %s field as %s', (operand, kind, problem) => {
    const field = { key: 'k', kind, label: 'K' } satisfies FilterSheetField;

    expect(filterSheetRangeProblem(field, { kind: 'range', ...operand })).toBe(problem);
  });
});

describe('groupFilterSheetOptions', () => {
  it('lists each group where its first option stands, with ungrouped options under no heading', () => {
    const groups = groupFilterSheetOptions(OPTIONS);

    expect(groups.map((group) => [group.group, group.options.map((o) => o.value)])).toEqual([
      ['Cards', ['c1', 'c2']],
      [undefined, ['x']],
      ['Accounts', ['a1']],
    ]);
  });

  it('narrows to labels and search text that hold the query, folding accents and case', () => {
    const groups = groupFilterSheetOptions(OPTIONS, '  CAFE ');

    expect(groups).toEqual([{ group: 'Accounts', options: [OPTIONS[3]] }]);
  });

  it('drops a heading whose options all miss the query', () => {
    expect(groupFilterSheetOptions(OPTIONS, 'zzz')).toEqual([]);
  });
});

const ACCOUNT = {
  key: 'account',
  kind: 'set',
  label: 'Account',
  multiple: false,
  options: [
    { label: 'Checking', value: 'a1' },
    { label: 'Savings', value: 'a2' },
  ],
} satisfies FilterSheetField;

const TAG = {
  key: 'tag',
  kind: 'set',
  label: 'Tag',
  options: [
    { label: 'One', value: 't1' },
    { label: 'Two', value: 't2' },
    { label: 'Three', value: 't3' },
    { label: 'Four', value: 't4' },
  ],
} satisfies FilterSheetField;

const AMOUNT = { key: 'amount', kind: 'number', label: 'Amount' } satisfies FilterSheetField;
const NAME = { key: 'name', kind: 'text', label: 'Name' } satisfies FilterSheetField;
const FIELDS: FilterSheetField[] = [ACCOUNT, TAG, AMOUNT, NAME];

const OPTIONS = [
  { group: 'Cards', label: 'Visa', value: 'c1' },
  { label: 'Loose', value: 'x' },
  { group: 'Cards', label: 'Master', value: 'c2' },
  { group: 'Accounts', label: 'Daily', searchText: 'Café', value: 'a1' },
];

const WORDS: FilterSheetWords = {
  atLeast: (value) => `≥ ${value}`,
  atMost: (value) => `≤ ${value}`,
  described: (row: FilterSheetRow) => `described ${row.field.key}`,
  empty: (row: FilterSheetRow) => (row.screen === 'list' ? 'All' : 'Any'),
  mixed: 'Several',
  more: (values, count) => `${values} +${String(count)}`,
  range: (from, to) => `${from} – ${to}`,
};

const TABLE_OPERATORS: [string, FilterSheetField][] = [
  ['anyOf', ACCOUNT],
  ['between', AMOUNT],
  ['between', { key: 'd', kind: 'date', label: 'D' }],
  ['contains', NAME],
  ['startsWith', { ...NAME, defaultOperator: 'startsWith' }],
  ['equals', { ...AMOUNT, sheet: { operator: 'equals' } }],
  ['is', { key: 'b', kind: 'boolean', label: 'B' }],
];

const LOCKED_ROWS: [string, FilterDescriptor][] = [
  ['an operator its screen does not write', setFilter(['a1'], 'noneOf')],
  ['two values on a single-value field', setFilter(['a1', 'a2'])],
  ['a number operator outside the range', number('greaterThan', 3)],
  [
    'two conditions',
    {
      conditions: [
        { operator: 'greaterThanOrEqual', value: 1 },
        { operator: 'lessThanOrEqual', value: 3 },
      ],
      join: 'or',
      kind: 'number',
    },
  ],
];

const LOCKED_TREES: [string, FilterGroup][] = [
  [
    'a nested group',
    and(
      { field: 'account', filter: setFilter(['a1']) },
      { join: 'or', rules: [{ field: 'tag', filter: setFilter(['t1']) }] },
    ),
  ],
  [
    'or over two rules',
    {
      join: 'or',
      rules: [
        { field: 'account', filter: setFilter(['a1']) },
        { field: 'tag', filter: setFilter(['t1']) },
      ],
    },
  ],
  [
    'two rules for one field',
    and({ field: 'tag', filter: setFilter(['t1']) }, { field: 'tag', filter: setFilter(['t2']) }),
  ],
];

const VALUE_TEXTS: [string, FilterGroup | null, string, string][] = [
  ['All for an empty list', null, 'tag', 'All'],
  ['Any for an empty range', null, 'amount', 'Any'],
  [
    'one option by its label',
    and({ field: 'account', filter: setFilter(['a2']) }),
    'account',
    'Savings',
  ],
  ['two options joined', and({ field: 'tag', filter: setFilter(['t1', 't2']) }), 'tag', 'One, Two'],
  [
    'two options and a count past two',
    and({ field: 'tag', filter: setFilter(['t1', 't2', 't3', 't4']) }),
    'tag',
    'One, Two +2',
  ],
  ['a range', and({ field: 'amount', filter: number('between', 1, 9) }), 'amount', '1 – 9'],
  [
    'a range of one value as the value',
    and({ field: 'amount', filter: number('between', 4, 4) }),
    'amount',
    '4',
  ],
  [
    'a lower bound',
    and({ field: 'amount', filter: number('greaterThanOrEqual', 2) }),
    'amount',
    '≥ 2',
  ],
  [
    'an upper bound',
    and({ field: 'amount', filter: number('lessThanOrEqual', 8) }),
    'amount',
    '≤ 8',
  ],
  ['one value', and({ field: 'name', filter: text('ann') }), 'name', 'ann'],
  [
    'a read-only rule in its sentence',
    and({ field: 'amount', filter: number('greaterThan', 3) }),
    'amount',
    'described amount',
  ],
  ['a field nested in a group', LOCKED_TREES[0]![1], 'tag', 'Several'],
];

const RANGES: [{ from: unknown; to: unknown }, FilterDescriptor | null][] = [
  [{ from: 1, to: 5 }, number('between', 1, 5)],
  [{ from: 1, to: null }, number('greaterThanOrEqual', 1)],
  [{ from: null, to: 5 }, number('lessThanOrEqual', 5)],
  [{ from: null, to: Number.NaN }, null],
];

const RANGE_PROBLEMS: [{ from: unknown; to: unknown }, FilterSheetField['kind'], string | null][] =
  [
    [{ from: 5, to: 1 }, 'number', 'reversed'],
    [{ from: 1, to: 1 }, 'number', null],
    [{ from: 1, to: null }, 'number', null],
    [{ from: '2026-03-02', to: '2026-03-01' }, 'date', 'reversed'],
    [{ from: '2026-03-01', to: null }, 'date', 'incomplete'],
    [{ from: null, to: null }, 'date', null],
  ];

function and(...rules: FilterGroup['rules']): FilterGroup {
  return { join: 'and', rules };
}

function number(operator: string, value: number, end?: number): FilterDescriptor {
  const condition = end === undefined ? { operator, value } : { end, operator, value };

  return { conditions: [condition], join: 'and', kind: 'number' } as FilterDescriptor;
}

function text(value: string): FilterDescriptor {
  return { conditions: [{ operator: 'contains', value }], join: 'and', kind: 'text' };
}
