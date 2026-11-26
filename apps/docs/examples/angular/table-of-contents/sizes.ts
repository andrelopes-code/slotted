import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-sizes',
  imports: [SlInline, SlTableOfContents],
  template: `
    <div slInline align="start" [gap]="8">
      <nav slTableOfContents value="size-shipments" [items]="items" label="Small" size="sm"></nav>
      <nav slTableOfContents value="size-shipments" [items]="items" label="Medium" size="md"></nav>
      <nav slTableOfContents value="size-shipments" [items]="items" label="Large" size="lg"></nav>
    </div>
  `,
})
export class TableOfContentsSizes {
  protected readonly items = [
    { id: 'size-orders', label: 'Orders' },
    { id: 'size-shipments', label: 'Shipments' },
    { id: 'size-returns', label: 'Returns' },
  ];
}
