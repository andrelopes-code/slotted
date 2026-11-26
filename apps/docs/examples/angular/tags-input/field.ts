import { Component } from '@angular/core';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

@Component({
  selector: 'app-tags-input-field',
  imports: [SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="5">
      <div slField [required]="true">
        <label slFieldLabel>To</label>
        <sl-tags-input name="to" placeholder="Add a recipient" type="email" [defaultValue]="held" />
        <span slFieldDescription>Everyone who should see this message.</span>
      </div>
      <div slField [invalid]="true" [required]="true">
        <label slFieldLabel>Approvers</label>
        <sl-tags-input name="approvers" placeholder="Add an approver" type="email" />
        <span slFieldError>Name at least one approver.</span>
      </div>
    </div>
  `,
})
export class TagsInputField {
  protected readonly held = ['ana.pereira@northwind.example'];
}
