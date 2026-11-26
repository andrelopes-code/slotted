import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

const HELD = ['ana.pereira@northwind.example'];

@Component({
  selector: 'app-tags-input-appearance',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="3">
      <sl-tags-input aria-label="To" size="sm" type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="To" size="md" type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="To" size="lg" type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="To" variant="outline" type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="To" variant="subtle" type="email" [defaultValue]="held" />
      <sl-tags-input aria-label="To" variant="plain" type="email" [defaultValue]="held" />
    </div>
  `,
})
export class TagsInputAppearance {
  protected readonly held = HELD;
}
