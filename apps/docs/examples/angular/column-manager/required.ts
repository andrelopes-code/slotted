import { Component } from '@angular/core';
import { SlColumnManager } from '@slotted/angular/column-manager';
import type { GridColumn } from '@slotted/core/grid';

const COLUMNS: GridColumn[] = [
  { id: 'number', label: 'Order', hideable: false },
  { id: 'customer', label: 'Customer' },
  { id: 'status', label: 'Status' },
  { id: 'total', label: 'Total', kind: 'number' },
  { id: 'due', label: 'Due date' },
];

const START = { hidden: ['status', 'total', 'due'] };

@Component({
  selector: 'app-column-manager-required',
  imports: [SlColumnManager],
  template: `
    <sl-column-manager presentation="inline" [columns]="columns" [defaultColumnState]="start" />
  `,
})
export class ColumnManagerRequiredExample {
  readonly columns = COLUMNS;
  readonly start = START;
}
