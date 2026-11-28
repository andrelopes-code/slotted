import type { GridColumn } from '@slotted/core/grid';
import { ColumnManager, ColumnManagerTrigger } from '@slotted/react/column-manager';
import type { ColumnManagerHandle } from '@slotted/react/column-manager';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useRef, useState } from 'react';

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

export default function ColumnManagerDrawerExample() {
  const manager = useRef<ColumnManagerHandle>(null);
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={3}>
      <Inline>
        <ColumnManagerTrigger manager={manager}>Columns</ColumnManagerTrigger>
      </Inline>
      <Text size="sm" tone="muted">
        {open ? 'The drawer is open.' : 'The drawer is closed.'}
      </Text>

      <ColumnManager
        columns={COLUMNS}
        onOpenChange={setOpen}
        open={open}
        presentation="drawer"
        ref={manager}
      />
    </Stack>
  );
}
