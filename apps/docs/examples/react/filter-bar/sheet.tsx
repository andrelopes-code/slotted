import { createFilterGroupPredicate } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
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

const USD = new Intl.NumberFormat('en-US', { currency: 'USD', style: 'currency' });

const FIELDS: FilterBarField[] = [
  {
    key: 'customer',
    kind: 'set',
    label: 'Customer',
    multiple: false,
    options: [
      { context: 'Germany', group: 'Wholesale', label: 'Alfreds Futterkiste', value: 'alfreds' },
      { context: 'Austria', group: 'Wholesale', label: 'Ernst Handel', value: 'ernst' },
      { context: 'France', group: 'Retail', label: 'Bon app', value: 'bon-app' },
      { context: 'Sweden', group: 'Retail', label: 'Folk och fa HB', value: 'folk' },
      { context: 'United Kingdom', group: 'Retail', label: 'Island Trading', value: 'island' },
    ],
  },
  {
    key: 'status',
    kind: 'set',
    label: 'Status',
    options: [
      { label: 'Paid', value: 'paid' },
      { label: 'Pending', value: 'pending' },
      { label: 'Overdue', value: 'overdue' },
      { label: 'Refunded', value: 'refunded' },
    ],
  },
  {
    key: 'amount',
    kind: 'number',
    label: 'Amount',
    min: 0,
    sheet: { format: (value) => USD.format(Number(value)) },
  },
];

const INVOICES: Invoice[] = [
  { amount: 1240, customer: 'alfreds', id: 'INV-2041', status: 'paid' },
  { amount: 860.5, customer: 'bon-app', id: 'INV-2042', status: 'pending' },
  { amount: 3410.25, customer: 'ernst', id: 'INV-2043', status: 'overdue' },
  { amount: 512, customer: 'folk', id: 'INV-2044', status: 'refunded' },
  { amount: 2088.9, customer: 'island', id: 'INV-2045', status: 'paid' },
  { amount: 975, customer: 'ernst', id: 'INV-2046', status: 'pending' },
];

const read = (row: Invoice, field: string): unknown => row[field as keyof Invoice];

export default function FilterBarSheetExample() {
  const [filter, setFilter] = useState<FilterGroup | null>(null);

  const keep = createFilterGroupPredicate(filter, read);
  const kept = INVOICES.filter((row) => keep(row));

  return (
    <Stack gap={4}>
      <FilterBar
        count={kept.length}
        fields={FIELDS}
        onValueChange={setFilter}
        presentation="sheet"
        value={filter}
      />

      <Stack gap={2}>
        {kept.map((row) => (
          <Text key={row.id} size="sm">
            {row.id} - {USD.format(row.amount)} - {row.status}
          </Text>
        ))}
      </Stack>
    </Stack>
  );
}
