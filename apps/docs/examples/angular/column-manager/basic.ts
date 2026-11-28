import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlColumnManager, SlColumnManagerTrigger } from '@slotted/angular/column-manager';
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

const DEFAULTS = { hidden: ['notes'], pinned: { start: ['number'], end: ['actions'] } };

@Component({
  selector: 'app-column-manager-basic',
  imports: [SlButton, SlColumnManager, SlColumnManagerTrigger, SlInline],
  template: `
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

    <sl-column-manager
      #manager="slColumnManager"
      [columns]="columns"
      [defaultColumnState]="defaults"
    />
  `,
})
export class ColumnManagerBasicExample {
  readonly columns = COLUMNS;
  readonly defaults = DEFAULTS;
}
