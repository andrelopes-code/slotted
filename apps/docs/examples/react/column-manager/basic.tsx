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

const DEFAULTS = { hidden: ['notes'], pinned: { start: ['number'], end: ['actions'] } };

export default function ColumnManagerBasicExample() {
  const manager = useRef<ColumnManagerHandle>(null);

  return (
    <>
      <Inline>
        <ColumnManagerTrigger manager={manager}>Columns</ColumnManagerTrigger>
      </Inline>

      <ColumnManager columns={COLUMNS} defaultColumnState={DEFAULTS} ref={manager} />
    </>
  );
}
