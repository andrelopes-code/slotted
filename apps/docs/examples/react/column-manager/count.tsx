import type { GridColumn } from '@slotted/core/grid';
import { ColumnManager, ColumnManagerTrigger } from '@slotted/react/column-manager';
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

const ORDERS = { hidden: [] };
const SHIPMENTS = { hidden: ['notes'] };
const INVOICES = { hidden: ['customer', 'status', 'owner', 'notes'] };

export default function ColumnManagerCountExample() {
  const orders = useRef<ColumnManagerHandle>(null);
  const shipments = useRef<ColumnManagerHandle>(null);
  const invoices = useRef<ColumnManagerHandle>(null);

  return (
    <>
      <Inline gap={3}>
        <ColumnManagerTrigger manager={orders}>Orders</ColumnManagerTrigger>
        <ColumnManagerTrigger manager={shipments}>Shipments</ColumnManagerTrigger>
        <ColumnManagerTrigger manager={invoices}>Invoices</ColumnManagerTrigger>
      </Inline>

      <ColumnManager columns={COLUMNS} defaultColumnState={ORDERS} ref={orders} />
      <ColumnManager columns={COLUMNS} defaultColumnState={SHIPMENTS} ref={shipments} />
      <ColumnManager columns={COLUMNS} defaultColumnState={INVOICES} ref={invoices} />
    </>
  );
}
