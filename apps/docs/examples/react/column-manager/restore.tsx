import type { GridColumn, GridColumnState } from '@slotted/core/grid';
import { normalizeColumnState } from '@slotted/core/grid';
import { ColumnManager } from '@slotted/react/column-manager';
import type { ColumnManagerRequest } from '@slotted/react/column-manager';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const COLUMNS: GridColumn[] = [
  { id: 'number', label: 'Order', hideable: false },
  { id: 'customer', label: 'Customer' },
  {
    id: 'status',
    label: 'Status',
    description: 'Fulfilment stage, updated when the ship date is confirmed',
  },
  {
    id: 'total',
    label: 'Total',
    kind: 'number',
    description: 'Order value with tax, in the order currency',
  },
  { id: 'due', label: 'Due date', description: 'The date promised to the customer' },
  { id: 'owner', label: 'Owner' },
  { id: 'notes', label: 'Notes' },
  { id: 'actions', label: 'Actions', kind: 'actions', reorderable: false },
];

const DEFAULTS = { hidden: ['notes'], pinned: { start: ['number'], end: ['actions'] } };
const START = { ...DEFAULTS, hidden: ['notes', 'owner', 'due', 'total'] };

export default function ColumnManagerRestoreExample() {
  const [state, setState] = useState(() => normalizeColumnState(START, COLUMNS));
  const [last, setLast] = useState('No request yet.');

  function handleChange(next: GridColumnState, request: ColumnManagerRequest) {
    setState(next);
    setLast(`change: ${request.change}, reason: ${request.reason}`);
  }

  return (
    <Stack gap={4}>
      <ColumnManager
        columnState={state}
        columns={COLUMNS}
        defaultColumnState={DEFAULTS}
        onColumnStateChange={handleChange}
        presentation="inline"
      />
      <Text size="sm" tone="muted">
        {last}
      </Text>
    </Stack>
  );
}
