import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlColumnManager, SlColumnManagerTrigger } from '@slotted/angular/column-manager';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-column-manager-drawer',
  imports: [SlButton, SlColumnManager, SlColumnManagerTrigger, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline>
        <button
          slButton
          tone="secondary"
          variant="outline"
          slColumnManagerTrigger
          [slColumnManagerTriggerFor]="manager"
          type="button"
        >
          Columns
        </button>
      </div>
      <p slText size="sm" tone="muted">
        {{ open() ? 'The drawer is open.' : 'The drawer is closed.' }}
      </p>

      <sl-column-manager
        #manager="slColumnManager"
        presentation="drawer"
        [columns]="columns"
        [(open)]="open"
      />
    </div>
  `,
})
export class ColumnManagerDrawerExample {
  readonly columns = COLUMNS;
  readonly open = signal(false);
}
