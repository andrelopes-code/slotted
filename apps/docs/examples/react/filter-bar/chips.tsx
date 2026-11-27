import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField } from '@slotted/react/filter-bar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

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
    { field: 'status', filter: setFilter(['paid', 'refunded']) },
    {
      field: 'customer',
      filter: { kind: 'text', join: 'and', conditions: [{ operator: 'contains', value: 'Ernst' }] },
    },
    {
      field: 'amount',
      filter: {
        kind: 'number',
        join: 'and',
        conditions: [{ operator: 'greaterThan', value: 1000 }],
      },
    },
    {
      field: 'priority',
      filter: { kind: 'boolean', join: 'and', conditions: [{ operator: 'is', value: true }] },
    },
  ],
};

export default function FilterBarChipsExample() {
  const [revealed, setRevealed] = useState(false);

  return (
    <Stack gap={3}>
      <FilterBar
        chipLimit={2}
        defaultValue={VALUE}
        fields={FIELDS}
        onRevealedChange={setRevealed}
        revealed={revealed}
      />

      <Text size="sm" tone="muted">
        {revealed ? 'All four chips are in view.' : 'Two chips are in view, two are folded.'}
      </Text>
    </Stack>
  );
}
