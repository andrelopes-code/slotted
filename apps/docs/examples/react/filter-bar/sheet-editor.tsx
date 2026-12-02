import type { FilterDescriptor, FilterGroup } from '@slotted/core/filter';
import { FilterBar } from '@slotted/react/filter-bar';
import type { FilterBarField } from '@slotted/react/filter-bar';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

/** The day the invoices are read on. */
const TODAY = '2026-09-30';

const PERIODS = { month: '2026-09-01', quarter: '2026-07-01', week: '2026-09-24' } as const;

const DAY = new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', timeZone: 'UTC' });

const FIELDS: FilterBarField[] = [
  {
    key: 'issued',
    kind: 'date',
    label: 'Issued',
    sheet: {
      editor: ({ onValueChange, value }) => (
        <SegmentedControl
          aria-label="Issued"
          onValueChange={(next) => onValueChange(issuedSince(next))}
          value={periodOf(value)}
        >
          <Segment value="week">This week</Segment>
          <Segment value="month">This month</Segment>
          <Segment value="quarter">This quarter</Segment>
        </SegmentedControl>
      ),
      format: (value) => DAY.format(new Date(`${String(value)}T00:00:00Z`)),
    },
  },
];

export default function FilterBarSheetEditorExample() {
  const [filter, setFilter] = useState<FilterGroup | null>(null);

  return (
    <Stack gap={4}>
      <FilterBar fields={FIELDS} onValueChange={setFilter} presentation="sheet" value={filter} />

      <Text size="sm" tone="muted">
        {filter ? JSON.stringify(filter.rules[0]) : 'No period chosen'}
      </Text>
    </Stack>
  );
}

function issuedSince(period: string | undefined): FilterDescriptor | null {
  const from = PERIODS[period as keyof typeof PERIODS];

  return from
    ? { conditions: [{ end: TODAY, operator: 'between', value: from }], join: 'and', kind: 'date' }
    : null;
}

function periodOf(value: FilterDescriptor | null): string | undefined {
  const from = value?.conditions[0]?.value;

  return Object.keys(PERIODS).find((key) => PERIODS[key as keyof typeof PERIODS] === from);
}
