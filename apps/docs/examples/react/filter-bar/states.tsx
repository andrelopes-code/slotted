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

export default function FilterBarStatesExample() {
  return (
    <Stack gap={3}>
      <Text size="sm" tone="muted">
        disabled
      </Text>
      <FilterBar defaultValue={VALUE} disabled fields={FIELDS} />

      <Text size="sm" tone="muted">
        loading
      </Text>
      <FilterBar defaultValue={VALUE} loading count={12} total={148} fields={FIELDS} />

      <Text size="sm" tone="muted">
        read only
      </Text>
      <FilterBar defaultValue={VALUE} readOnly fields={FIELDS} />
    </Stack>
  );
}
