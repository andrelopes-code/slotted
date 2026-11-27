import { toFilterBarParams } from '@slotted/core/filter';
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
];

export default function FilterBarQueryExample() {
  const [filter, setFilter] = useState<FilterGroup | null>(null);
  const [query, setQuery] = useState('');

  const params = toFilterBarParams({ filter, query }).toString();

  return (
    <Stack gap={3}>
      <FilterBar
        fields={FIELDS}
        onQueryChange={setQuery}
        onValueChange={setFilter}
        query={query}
        queryDelay={120}
        shortcut="/"
        value={filter}
      />

      <Text size="sm" tone="muted">
        Query string: {params === '' ? 'empty' : params}
      </Text>
    </Stack>
  );
}
