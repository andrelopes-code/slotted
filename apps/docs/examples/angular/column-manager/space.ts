import { Component } from '@angular/core';
import { SlColumnManager } from '@slotted/angular/column-manager';
import type { GridColumn, GridOutOfSpace } from '@slotted/core/grid';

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

@Component({
  selector: 'app-column-manager-space',
  imports: [SlColumnManager],
  template: `
    <sl-column-manager presentation="inline" [columns]="columns" [outOfSpace]="outOfSpace" />
  `,
})
export class ColumnManagerSpaceExample {
  readonly columns = COLUMNS;
  readonly outOfSpace = OUT_OF_SPACE;
}
