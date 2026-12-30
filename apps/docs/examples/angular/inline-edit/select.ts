import { Component } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor, SlInlineEditValue } from '@slotted/angular/inline-edit';
import { SlSelect, SlSelectItem, type SelectSelection } from '@slotted/angular/select';

const CARRIERS = [
  { value: 'kestrel', label: 'Kestrel Freight' },
  { value: 'bluewater', label: 'Bluewater Logistics' },
  { value: 'northline', label: 'Northline Express' },
];

@Component({
  selector: 'app-inline-edit-select',
  imports: [SlInlineEdit, SlInlineEditEditor, SlInlineEditValue, SlSelect, SlSelectItem],
  template: `
    <sl-inline-edit #carrier label="Carrier" [value]="initial">
      <ng-template slInlineEditValue [slInlineEditValueOf]="carrier" let-value>{{
        carrierName(value)
      }}</ng-template>
      <ng-template slInlineEditEditor [slInlineEditEditorOf]="carrier" let-field>
        <sl-select
          [aria-label]="field.label"
          [invalid]="field.invalid"
          [readOnly]="field.readOnly"
          [items]="carriers"
          [size]="field.size"
          [value]="field.value"
          (valueChange)="field.setValue($event)"
        >
          @for (option of carriers; track option.value) {
            <sl-select-item [value]="option.value">{{ option.label }}</sl-select-item>
          }
        </sl-select>
      </ng-template>
    </sl-inline-edit>
  `,
})
export class InlineEditSelect {
  protected readonly carriers = CARRIERS;
  protected readonly initial: SelectSelection = 'kestrel';

  protected carrierName(value: SelectSelection) {
    return CARRIERS.find((carrier) => carrier.value === value)?.label ?? '';
  }
}
