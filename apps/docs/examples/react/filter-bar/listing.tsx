import { createFilterGroupPredicate, createSearchPredicate } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { Button } from '@slotted/react/button';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField } from '@slotted/react/filter-bar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

interface Invoice {
  amount: number;
  customer: string;
  id: string;
  status: string;
}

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

const INVOICES: Invoice[] = [
  { amount: 1240, customer: 'Alfreds Futterkiste', id: 'INV-2041', status: 'paid' },
  { amount: 860.5, customer: 'Bon app', id: 'INV-2042', status: 'pending' },
  { amount: 3410.25, customer: 'Ernst Handel', id: 'INV-2043', status: 'overdue' },
  { amount: 512, customer: 'Folk och fa HB', id: 'INV-2044', status: 'refunded' },
  { amount: 2088.9, customer: 'Island Trading', id: 'INV-2045', status: 'paid' },
  { amount: 975, customer: 'Ernst Handel', id: 'INV-2046', status: 'pending' },
  { amount: 4120, customer: 'Alfreds Futterkiste', id: 'INV-2047', status: 'overdue' },
];

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const read = (row: Invoice, field: string): unknown => row[field as keyof Invoice];

export default function FilterBarListingExample() {
  const [filter, setFilter] = useState<FilterGroup | null>(null);
  const [query, setQuery] = useState('');

  const keep = createFilterGroupPredicate(filter, read);
  const find = createSearchPredicate(query, read, ['customer', 'id']);
  const kept = INVOICES.filter((row) => keep(row) && find(row));

  return (
    <Stack gap={4}>
      <FilterBar
        count={kept.length}
        fields={FIELDS}
        onQueryChange={setQuery}
        onValueChange={setFilter}
        query={query}
        total={INVOICES.length}
        value={filter}
      >
        <Button variant="ghost">Export CSV</Button>
      </FilterBar>

      <Stack gap={2}>
        {kept.map((row) => (
          <Text key={row.id} size="sm">
            {row.id} - {row.customer} - {row.status} - {USD.format(row.amount)}
          </Text>
        ))}
      </Stack>
    </Stack>
  );
}
