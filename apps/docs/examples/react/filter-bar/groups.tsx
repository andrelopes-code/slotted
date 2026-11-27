import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { Button } from '@slotted/react/button';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField, FilterBarHandle } from '@slotted/react/filter-bar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { useRef } from 'react';

const STATUSES = [
  { label: 'Paid', value: 'paid' },
  { label: 'Pending', value: 'pending' },
  { label: 'Overdue', value: 'overdue' },
  { label: 'Refunded', value: 'refunded' },
];

const FIELDS: FilterBarField[] = [
  { icon: 'circle', key: 'status', kind: 'set', label: 'Status', options: STATUSES },
  { icon: 'person', key: 'customer', kind: 'text', label: 'Customer' },
  { key: 'amount', kind: 'number', label: 'Amount', min: 0 },
  { icon: 'calendar', key: 'due', kind: 'date', label: 'Due date' },
  { icon: 'star', key: 'priority', kind: 'boolean', label: 'Priority' },
];

const VALUE: FilterGroup = {
  join: 'and',
  rules: [
    { field: 'status', filter: setFilter(['overdue']) },
    {
      join: 'or',
      rules: [
        {
          field: 'amount',
          filter: {
            kind: 'number',
            join: 'and',
            conditions: [{ operator: 'greaterThan', value: 5000 }],
          },
        },
        {
          field: 'priority',
          filter: { kind: 'boolean', join: 'and', conditions: [{ operator: 'is', value: true }] },
        },
      ],
    },
  ],
};

export default function FilterBarGroupsExample() {
  const bar = useRef<FilterBarHandle>(null);

  function handleOpen() {
    bar.current?.open();
  }

  return (
    <Stack gap={3}>
      <FilterBar defaultValue={VALUE} fields={FIELDS} ref={bar} />

      <Inline>
        <Button onClick={handleOpen}>Open the builder</Button>
      </Inline>
    </Stack>
  );
}
