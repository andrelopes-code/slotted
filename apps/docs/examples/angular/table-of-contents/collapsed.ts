import { Component } from '@angular/core';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-collapsed',
  imports: [SlTableOfContents],
  template: `
    <nav
      slTableOfContents
      value="phone-shipping"
      [items]="items"
      label="On this page"
      layout="collapsed"
    ></nav>
  `,
})
export class TableOfContentsCollapsed {
  protected readonly items = [
    { id: 'phone-summary', label: 'Order summary' },
    { id: 'phone-items', label: 'Items' },
    { id: 'phone-shipping', label: 'Shipping' },
    { id: 'phone-payment', label: 'Payment' },
    { id: 'phone-history', label: 'Order history' },
  ];
}
