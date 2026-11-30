import type { GridColumn } from '@slotted/core/grid';
import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { IconButton } from '../button';
import { Glyph } from '../icon';
import { DataList } from './index';

interface Account {
  readonly id: string;
  readonly name: string;
}

const COLUMNS: GridColumn<Account>[] = [
  { id: 'name', label: 'Name', rowHeader: true },
  { id: 'actions', kind: 'actions', label: 'Actions' },
];

/* The control of a record makes its row taller than its text, on both screens. */
describe('a record with a title and an action', () => {
  it.each(['sm', 'md', 'lg'] as const)('is as tall as its skeleton (%s)', (size) => {
    const loading = draw({ loading: true, rows: [], size });
    const skeleton = height(loading.container);
    loading.unmount();

    const loaded = draw({ loading: false, rows: [{ id: 'a', name: 'Checking' }], size });

    expect(loaded.container.querySelector('[data-part="loader"]')).toBeNull();
    expect(skeleton).toBeCloseTo(height(loaded.container), 0);
  });
});

interface DrawProps {
  readonly loading: boolean;
  readonly rows: readonly Account[];
  readonly size: 'sm' | 'md' | 'lg';
}

function draw({ loading, rows, size }: DrawProps) {
  return render(
    <DataList
      columns={COLUMNS}
      label="Accounts"
      loading={loading}
      loadingDelay={0}
      renderCell={({ column, row }) =>
        column.id === 'actions' ? (
          <IconButton aria-label={`Open ${row.name}`} size="sm" variant="ghost">
            <Glyph name="ellipsis" />
          </IconButton>
        ) : undefined
      }
      rowKey={(row) => row.id}
      rows={rows}
      size={size}
    />,
  );
}

function height(container: HTMLElement) {
  return container.querySelector('[data-ui="list-item"]')!.getBoundingClientRect().height;
}

interface Placed {
  readonly id: string;
  readonly name: string;
  readonly status: string;
  readonly region: string;
}

/**
 * A group's name was drawn in the type of a field label: twelve pixels,
 * semibold, muted ink, on the row's own ground. `Region: Lisbon · 2` read as one
 * more pair of a record, not as the edge between two groups. A band of sunken
 * ground fixed that and read as a slab across the list. The name is `list`'s
 * ruled heading: the page's ink over a rule, no ground, with twice the room
 * above it that it has below, so it belongs to the rows after it.
 */
describe('the name of a group of records', () => {
  it('stands apart from the field labels of its records', () => {
    const { container } = render(
      <DataList<Placed>
        columns={[
          { id: 'name', label: 'Account', rowHeader: true },
          { id: 'status', label: 'Status', priority: 1 },
          { id: 'region', label: 'Region', priority: 2 },
        ]}
        defaultQuery={{ sort: [], filter: null, search: '', page: null, group: ['region'] }}
        fields={1}
        label="Accounts"
        rowKey="id"
        rows={[
          { id: 'a', name: 'Acme Logistics', status: 'Active', region: 'Lisbon' },
          { id: 'b', name: 'Borealis Foods', status: 'On hold', region: 'Porto' },
        ]}
      />,
    );
    const heading = container.querySelector<HTMLElement>('[data-part="section-label"]')!;
    const field = container.querySelector<HTMLElement>('[data-part="field-label"]')!;
    const row = container.querySelector<HTMLElement>('[data-ui="list-item"]')!;
    const style = getComputedStyle(heading);

    expect(style.backgroundColor).toBe(getComputedStyle(row).backgroundColor);
    expect(style.borderBottomWidth).toBe('1px');
    expect(style.color).not.toBe(getComputedStyle(field).color);
    expect(parseFloat(style.paddingTop)).toBe(2 * parseFloat(style.paddingBottom));
  });
});
