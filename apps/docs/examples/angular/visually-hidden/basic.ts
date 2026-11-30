import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlGrid } from '@slotted/angular/grid';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

@Component({
  selector: 'app-visually-hidden-basic',
  imports: [SlButton, SlGrid, SlStack, SlText, SlVisuallyHidden],
  template: `
    <div slStack [gap]="3">
      <div slGrid align="center" [columns]="3" [gap]="3" justify="start">
        @for (invoice of invoices; track invoice.id) {
          <p slText weight="semibold">{{ invoice.id }}</p>
          <p slText align="end" numeric="tabular">{{ invoice.total }}</p>
          <button slButton size="sm" tone="danger" variant="outline">
            Delete
            <span slVisuallyHidden> invoice {{ invoice.id }}</span>
          </button>
        }
      </div>
      <p slText size="sm" tone="muted">
        Visible: Delete, twice. Read aloud: Delete invoice INV-20418, Delete invoice INV-20419.
      </p>
    </div>
  `,
})
export class VisuallyHiddenBasic {
  protected readonly invoices = [
    { id: 'INV-20418', total: '$1,240.00' },
    { id: 'INV-20419', total: '$860.50' },
  ] as const;
}
