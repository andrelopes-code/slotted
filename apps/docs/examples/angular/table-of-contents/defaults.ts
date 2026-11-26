import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  provideTableOfContentsDefaults,
  SlTableOfContents,
} from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-defaults',
  imports: [SlStack, SlTableOfContents],
  providers: [provideTableOfContentsDefaults({ numbered: true, size: 'sm' })],
  template: `
    <div slStack [gap]="5">
      <nav slTableOfContents [items]="items" label="Inherits the provider"></nav>
      <nav slTableOfContents [items]="items" label="States its own size" size="lg"></nav>
    </div>
  `,
})
export class TableOfContentsDefaults {
  protected readonly items = [
    { id: 'def-overview', label: 'Overview' },
    { id: 'def-pricing', label: 'Pricing' },
    { id: 'def-delivery', label: 'Delivery' },
  ];
}
