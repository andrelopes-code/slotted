import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

const HELD = ['ana.pereira@northwind.example', 'wei.zhang@northwind.example'];

@Component({
  selector: 'app-tags-input-states',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input aria-label="Disabled" disabled type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="Read-only" readOnly type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="Required" placeholder="Add a recipient" required type="email" />
      <sl-tags-input
        aria-label="Invalid"
        invalid
        placeholder="Add a recipient"
        required
        type="email"
      />
    </div>
  `,
})
export class TagsInputStates {
  protected readonly held = HELD;
}
