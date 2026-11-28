import { Component, signal } from '@angular/core';
import { SlColumnManager } from '@slotted/angular/column-manager';
import type { ColumnManagerRequest } from '@slotted/angular/column-manager';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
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
  selector: 'app-column-manager-confirm',
  imports: [SlColumnManager, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <sl-column-manager
        apply="confirm"
        presentation="inline"
        [columns]="columns"
        (columnStateChangeRequest)="handleChange($event)"
      />
      <p slText size="sm" tone="muted">{{ last() }}</p>
    </div>
  `,
})
export class ColumnManagerConfirmExample {
  readonly columns = COLUMNS;
  readonly last = signal('Nothing applied yet.');

  handleChange(request: ColumnManagerRequest) {
    this.last.set(`Applied: ${request.changes.join(', ')}. Reason: ${request.reason}.`);
  }
}
