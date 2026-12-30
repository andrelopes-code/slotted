import { Component } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import {
  SlTable,
  SlTableBody,
  SlTableCell,
  SlTableColumnHeader,
  SlTableContent,
  SlTableHead,
  SlTableRow,
  SlTableRowHeader,
} from '@slotted/angular/table';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

const LINES = [
  { sku: 'PRD-0412', product: 'Chai', note: 'Seasonal blend' },
  { sku: 'PRD-0413', product: 'Chang', note: '' },
  { sku: 'PRD-0414', product: 'Aniseed Syrup', note: 'Glass bottles, fragile' },
];

@Component({
  selector: 'app-inline-edit-cell',
  imports: [
    SlInlineEdit,
    SlInlineEditEditor,
    SlTable,
    SlTableBody,
    SlTableCell,
    SlTableColumnHeader,
    SlTableContent,
    SlTableHead,
    SlTableRow,
    SlTableRowHeader,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slTable [columns]="3">
      <div slTableContent aria-label="Receiving notes">
        <thead slTableHead>
          <tr slTableRow>
            <th slTableColumnHeader>SKU</th>
            <th slTableColumnHeader>Product</th>
            <th slTableColumnHeader>Note</th>
          </tr>
        </thead>
        <tbody slTableBody>
          @for (line of lines; track line.sku) {
            <tr slTableRow [value]="line.sku">
              <th slTableRowHeader text="nowrap">{{ line.sku }}</th>
              <td slTableCell>{{ line.product }}</td>
              <td slTableCell>
                <sl-inline-edit
                  placeholder="Add a note"
                  size="sm"
                  [label]="'Note for ' + line.sku"
                  [value]="line.note"
                >
                  <ng-template slInlineEditEditor let-field>
                    <div slTextField variant="plain" [size]="field.size">
                      <input
                        slTextFieldInput
                        [attr.aria-label]="field.label"
                        [attr.aria-describedby]="field.describedBy"
                        [invalid]="field.invalid"
                        [readonly]="field.readOnly"
                        [value]="field.value"
                        (valueChange)="field.setValue($event)"
                      />
                    </div>
                  </ng-template>
                </sl-inline-edit>
              </td>
            </tr>
          }
        </tbody>
      </div>
    </div>
  `,
})
export class InlineEditCell {
  protected readonly lines = LINES;
}
