import { Component } from '@angular/core';
import { SlInlineEdit, SlInlineEditEditor } from '@slotted/angular/inline-edit';
import { SlTextarea } from '@slotted/angular/textarea';

@Component({
  selector: 'app-inline-edit-multiline',
  imports: [SlInlineEdit, SlInlineEditEditor, SlTextarea],
  template: `
    <sl-inline-edit label="Delivery instructions" multiline [value]="instructions">
      <ng-template slInlineEditEditor let-field>
        <textarea
          slTextarea
          rows="3"
          [attr.aria-label]="field.label"
          [attr.aria-describedby]="field.describedBy"
          [invalid]="field.invalid"
          [readonly]="field.readOnly"
          [size]="field.size"
          [value]="field.value"
          (valueChange)="field.setValue($event)"
        ></textarea>
      </ng-template>
    </sl-inline-edit>
  `,
})
export class InlineEditMultiline {
  protected readonly instructions =
    'Deliver to the loading bay on Pier Road.\nCall the night manager 30 minutes before arrival.';
}
