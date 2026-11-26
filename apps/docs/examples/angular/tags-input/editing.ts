import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

@Component({
  selector: 'app-tags-input-editing',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input
        aria-label="Approvers, in order"
        editable
        reorderable
        type="email"
        [defaultValue]="approvers"
      />
      <sl-tags-input aria-label="Cc" type="email" [defaultValue]="copied" [lockedValues]="locked" />
    </div>
  `,
})
export class TagsInputEditing {
  protected readonly approvers = [
    'ana.pereira@northwind.example',
    'wei.zhang@northwind.example',
    'marcus.okafor@northwind.example',
  ];

  protected readonly copied = ['support@northwind.example', 'daniel.kim@northwind.example'];

  protected readonly locked = ['support@northwind.example'];
}
