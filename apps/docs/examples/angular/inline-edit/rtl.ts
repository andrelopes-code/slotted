import { Component } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import { SlTextField, SlTextFieldInput } from '@slotted/angular/text-field';

@Component({
  selector: 'app-inline-edit-rtl',
  imports: [SlInlineEdit, SlInlineEditEditor, SlTextField, SlTextFieldInput],
  template: `
    <div dir="rtl">
      <sl-inline-edit label="Branch" value="Dubai branch, Jebel Ali warehouse">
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
    </div>
  `,
})
export class InlineEditRtl {}
