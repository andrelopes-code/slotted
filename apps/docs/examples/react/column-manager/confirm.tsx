import type { GridColumn, GridColumnState } from '@slotted/core/grid';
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

export default function ColumnManagerConfirmExample() {
  const [last, setLast] = useState('Nothing applied yet.');

  function handleChange(_next: GridColumnState, request: ColumnManagerRequest) {
    setLast(`Applied: ${request.changes.join(', ')}. Reason: ${request.reason}.`);
  }

  return (
    <Stack gap={4}>
      <ColumnManager
        apply="confirm"
        columns={COLUMNS}
        onColumnStateChange={handleChange}
        presentation="inline"
      />
      <Text size="sm" tone="muted">
        {last}
      </Text>
    </Stack>
  );
}
