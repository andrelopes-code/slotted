import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  provideColumnManagerDefaults,
  SlColumnManager,
  SlColumnManagerTrigger,
} from '@slotted/angular/column-manager';
import { SlInline } from '@slotted/angular/inline';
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

@Component({
  selector: 'app-column-manager-defaults',
  imports: [SlButton, SlColumnManager, SlColumnManagerTrigger, SlInline],
  providers: [provideColumnManagerDefaults({ apply: 'confirm', presentation: 'drawer' })],
  template: `
    <div slInline [gap]="3">
      <button
        slButton
        tone="secondary"
        variant="outline"
        slColumnManagerTrigger
        [slColumnManagerTriggerFor]="orders"
        type="button"
      >
        Orders
      </button>
      <button
        slButton
        tone="secondary"
        variant="outline"
        slColumnManagerTrigger
        [slColumnManagerTriggerFor]="shipments"
        type="button"
      >
        Shipments
      </button>
    </div>

    <sl-column-manager #orders="slColumnManager" [columns]="columns" />
    <sl-column-manager #shipments="slColumnManager" presentation="popover" [columns]="columns" />
  `,
})
export class ColumnManagerDefaultsExample {
  readonly columns = COLUMNS;
}
