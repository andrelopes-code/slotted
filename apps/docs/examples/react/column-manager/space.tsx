import type { GridColumn, GridOutOfSpace } from '@slotted/core/grid';
import { ColumnManager } from '@slotted/react/column-manager';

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

const OUT_OF_SPACE: GridOutOfSpace = { popin: ['owner'], hidden: ['notes'] };

export default function ColumnManagerSpaceExample() {
  return <ColumnManager columns={COLUMNS} outOfSpace={OUT_OF_SPACE} presentation="inline" />;
}
