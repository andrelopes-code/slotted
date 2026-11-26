import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

@Component({
  selector: 'app-tags-input-duplicates',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input
        aria-label="Recipients"
        placeholder="Type ANA.PEREIRA@NORTHWIND.EXAMPLE"
        type="email"
        [defaultValue]="recipients"
      />
      <sl-tags-input
        allowDuplicates
        aria-label="Line items"
        placeholder="Add an item"
        [defaultValue]="lines"
      />
    </div>
  `,
})
export class TagsInputDuplicates {
  protected readonly recipients = ['ana.pereira@northwind.example', 'wei.zhang@northwind.example'];

  protected readonly lines = ['Pallet wrap', 'Pallet wrap'];
}
