import { setFilter } from '@slotted/core/filter';
import type { FilterGroup } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField } from '@slotted/react/filter-bar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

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
  rules: [{ field: 'status', filter: setFilter(['overdue']) }],
};

export default function FilterBarSizesExample() {
  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        sm
      </Text>
      <FilterBar defaultValue={VALUE} fields={FIELDS} size="sm" />

      <Text size="sm" tone="muted">
        md
      </Text>
      <FilterBar defaultValue={VALUE} fields={FIELDS} size="md" />

      <Text size="sm" tone="muted">
        lg
      </Text>
      <FilterBar defaultValue={VALUE} fields={FIELDS} size="lg" />
    </Stack>
  );
}
