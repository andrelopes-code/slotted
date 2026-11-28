import type { GridColumn } from '@slotted/core/grid';
import {
  ColumnManager,
  ColumnManagerProvider,
  ColumnManagerTrigger,
} from '@slotted/react/column-manager';
import type { ColumnManagerHandle } from '@slotted/react/column-manager';
import { Inline } from '@slotted/react/inline';
import { useRef } from 'react';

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

export default function ColumnManagerDefaultsExample() {
  const orders = useRef<ColumnManagerHandle>(null);
  const shipments = useRef<ColumnManagerHandle>(null);

  return (
    <ColumnManagerProvider apply="confirm" presentation="drawer">
      <Inline gap={3}>
        <ColumnManagerTrigger manager={orders}>Orders</ColumnManagerTrigger>
        <ColumnManagerTrigger manager={shipments}>Shipments</ColumnManagerTrigger>
      </Inline>

      <ColumnManager columns={COLUMNS} ref={orders} />
      <ColumnManager columns={COLUMNS} presentation="popover" ref={shipments} />
    </ColumnManagerProvider>
  );
}
