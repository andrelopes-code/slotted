import { Component } from '@angular/core';
import { SlTagsInput } from '@slotted/angular/tags-input';

@Component({
  selector: 'app-tags-input-basic',
  imports: [SlTagsInput],
  template: `
    <sl-tags-input
      aria-label="To"
      type="email"
      placeholder="Add a recipient"
      [defaultValue]="held"
    />
  `,
})
export class TagsInputBasic {
  protected readonly held = ['ana.pereira@northwind.example', 'wei.zhang@northwind.example'];
}
