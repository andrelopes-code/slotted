import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTable,
  SlTableBody,
  SlTableCaption,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';
import { SlText } from '@slotted/angular/typography';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

@Component({
  selector: 'app-visually-hidden-table-heading',
  imports: [
    SlButton,
    SlStack,
    SlTable,
    SlTableBody,
    SlTableCaption,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
    SlText,
    SlVisuallyHidden,
  ],
  template: `
    <div slStack [gap]="3">
      <div slTable [columns]="3">
        <div slTableContent>
          <caption slTableCaption>
            Orders placed today
          </caption>
          <thead slTableHead>
            <tr slTableRow>
              <th slTableColumnHeader>Order</th>
              <th slTableColumnHeader numeric>Total</th>
              <th slTableColumnHeader><span slVisuallyHidden>Actions</span></th>
            </tr>
          </thead>
          <tbody slTableBody>
            @for (order of orders; track order.id) {
              <tr slTableRow [value]="order.id">
                <th slTableRowHeader>{{ order.id }}</th>
                <td slTableCell numeric>{{ order.total }}</td>
                <td slTableCell>
                  <button slButton size="sm" tone="danger" variant="ghost">
                    Cancel
                    <span slVisuallyHidden> order {{ order.id }}</span>
                  </button>
                </td>
              </tr>
            }
          </tbody>
        </div>
      </div>
      <p slText size="sm" tone="muted">
        Visible: no heading over the Cancel buttons. Read aloud: the column Actions, and Cancel
        order SO-10421 on the first button.
      </p>
    </div>
  `,
})
export class VisuallyHiddenTableHeading {
  protected readonly orders = [
    { id: 'SO-10421', total: '$1,240.00' },
    { id: 'SO-10422', total: '$860.50' },
    { id: 'SO-10423', total: '$3,410.25' },
  ] as const;
}
