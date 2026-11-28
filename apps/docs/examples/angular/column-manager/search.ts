import { Component } from '@angular/core';
import { SlColumnManager } from '@slotted/angular/column-manager';
import type { GridColumn } from '@slotted/core/grid';

const COLUMNS: GridColumn[] = [
  { id: 'number', label: 'Order', hideable: false },
  { id: 'customer', label: 'Customer', description: 'The account that placed the order' },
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
  { id: 'shipped', label: 'Shipped', description: 'The date the carrier collected the parcel' },
  { id: 'owner', label: 'Owner', description: 'The sales representative who owns the account' },
  { id: 'carrier', label: 'Carrier' },
];

@Component({
  selector: 'app-column-manager-search',
  imports: [SlColumnManager],
  template: `<sl-column-manager presentation="inline" [columns]="columns" />`,
})
export class ColumnManagerSearchExample {
  readonly columns = COLUMNS;
}
