import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTagsInput } from '@slotted/angular/tags-input';

const MANY = [
  'ana.pereira@northwind.example',
  'wei.zhang@northwind.example',
  'marcus.okafor@northwind.example',
  'priya.raman@northwind.example',
  'lucas.meyer@northwind.example',
  'sofia.rossi@northwind.example',
  'daniel.kim@northwind.example',
  'elena.petrova@northwind.example',
];

@Component({
  selector: 'app-tags-input-overflow',
  imports: [SlStack, SlTagsInput],
  template: `
    <div slStack [gap]="4">
      <sl-tags-input
        aria-label="Wrapping list"
        overflow="wrap"
        type="email"
        [defaultValue]="many"
      />
      <sl-tags-input
        aria-label="Collapsing list"
        overflow="collapse"
        type="email"
        [defaultValue]="many"
      />
    </div>
  `,
})
export class TagsInputOverflow {
  protected readonly many = MANY;
}
