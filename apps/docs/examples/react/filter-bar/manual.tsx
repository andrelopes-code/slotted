import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField, FilterBarValueRequest } from '@slotted/react/filter-bar';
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
  rules: [{ field: 'status', filter: setFilter(['pending']) }],
};

export default function FilterBarManualExample() {
  const [applied, setApplied] = useState(0);

  function handleValueChange(next: FilterGroup | null, request: FilterBarValueRequest) {
    if (request.reason === 'submit') setApplied(next?.rules.length ?? 0);
  }

  return (
    <Stack gap={3}>
      <FilterBar
        apply="manual"
        defaultValue={VALUE}
        fields={FIELDS}
        onValueChange={handleValueChange}
      />

      <Text size="sm" tone="muted">
        Rules sent to the server by the last Apply: {applied}
      </Text>
    </Stack>
  );
}
