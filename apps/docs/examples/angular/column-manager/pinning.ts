import { Component } from '@angular/core';
import { SlColumnManager } from '@slotted/angular/column-manager';
import type { GridColumn } from '@slotted/core/grid';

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

const START = { pinned: { start: ['number', 'customer'], end: ['actions'] } };

@Component({
  selector: 'app-column-manager-pinning',
  imports: [SlColumnManager],
  template: `
    <sl-column-manager presentation="inline" [columns]="columns" [defaultColumnState]="start" />
  `,
})
export class ColumnManagerPinningExample {
  readonly columns = COLUMNS;
  readonly start = START;
}
