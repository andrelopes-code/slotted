import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import { SlNumberField, SlNumberFieldInput } from '@slotted/angular/number-field';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-inline-edit-details',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlInlineEdit,
    SlInlineEditEditor,
    SlNumberField,
    SlNumberFieldInput,
    SlTextField,
    SlTextFieldInput,
  ],
  template: `
    <div slDescriptionList>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Customer</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit label="Customer" value="Harbor Street Grocers">
            <ng-template slInlineEditEditor let-field>
              <div slTextField [size]="field.size">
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
        </dd>
      </div>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>PO number</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit label="PO number" placeholder="Add a PO number">
            <ng-template slInlineEditEditor let-field>
              <div slTextField [size]="field.size">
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
        </dd>
      </div>
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Pallets</dt>
        <dd slDescriptionListDescription>
          <sl-inline-edit #pallets label="Pallets" [value]="initialPallets">
            <ng-template slInlineEditEditor [slInlineEditEditorOf]="pallets" let-field>
              <div slNumberField [size]="field.size">
                <input
                  slNumberFieldInput
                  min="1"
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
        </dd>
      </div>
    </div>
  `,
})
export class InlineEditDetails {
  protected readonly initialPallets: number | null = 6;
}
