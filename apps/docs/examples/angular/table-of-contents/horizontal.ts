import { Component } from '@angular/core';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-horizontal',
  imports: [SlTableOfContents],
  template: `<nav
    slTableOfContents
    value="bar-replenishment"
    [items]="items"
    layout="horizontal"
  ></nav>`,
})
export class TableOfContentsHorizontal {
  protected readonly items = [
    { id: 'bar-forecast', label: 'Demand forecast' },
    {
      id: 'bar-replenishment',
      label: 'Replenishment',
      children: [
        { id: 'bar-reorder-points', label: 'Reorder points' },
        { id: 'bar-safety-stock', label: 'Safety stock' },
      ],
    },
    { id: 'bar-suppliers', label: 'Supplier performance' },
    { id: 'bar-carriers', label: 'Carrier scorecards' },
    { id: 'bar-warehouses', label: 'Warehouse capacity' },
    { id: 'bar-exceptions', label: 'Exceptions' },
  ];
}
