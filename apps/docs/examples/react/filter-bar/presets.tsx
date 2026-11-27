import { setFilter } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField, FilterBarPreset } from '@slotted/react/filter-bar';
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

const VIEWS: FilterBarPreset[] = [
  {
    key: 'overdue',
    label: 'Overdue invoices',
    value: {
      join: 'and',
      rules: [{ field: 'status', filter: setFilter(['overdue']) }],
    },
  },
  {
    key: 'large',
    label: 'Open over $1,000',
    value: {
      join: 'and',
      rules: [
        { field: 'status', filter: setFilter(['pending', 'overdue']) },
        {
          field: 'amount',
          filter: {
            kind: 'number',
            join: 'and',
            conditions: [{ operator: 'greaterThan', value: 1000 }],
          },
        },
      ],
    },
  },
];

export default function FilterBarPresetsExample() {
  const [view, setView] = useState<string | null>(null);
  const [saved, setSaved] = useState(0);

  return (
    <Stack gap={3}>
      <FilterBar
        fields={FIELDS}
        onPresetChange={setView}
        onPresetSave={() => setSaved(saved + 1)}
        preset={view}
        presets={VIEWS}
      />

      <Text size="sm" tone="muted">
        Current view: {view ?? 'none'}. Save requests: {saved}.
      </Text>
    </Stack>
  );
}
