import type { GridColumn } from '@slotted/core/grid';
import { ColumnManager } from '@slotted/react/column-manager';

const COLUMNS: GridColumn[] = [
  { id: 'number', label: 'Order', hideable: false },
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status' },
  { id: 'total', label: 'Total', kind: 'number' },
  { id: 'due', label: 'Due date' },
];

const START = { hidden: ['status', 'total', 'due'] };

export default function ColumnManagerRequiredExample() {
  return <ColumnManager columns={COLUMNS} defaultColumnState={START} presentation="inline" />;
}
