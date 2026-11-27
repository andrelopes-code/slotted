import { Component } from '@angular/core';
import { SlMarkdown } from '@slotted/angular/markdown';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-markdown-tables',
  imports: [SlMarkdown, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slMarkdown size="md" [source]="rates"></div>
      <div slMarkdown size="md" [source]="lanes"></div>
    </div>
  `,
})
export class MarkdownTables {
  protected readonly rates = `| Carrier | Pickups | Cost per pallet |
| :--- | :---: | ---: |
| Northwind Freight | 12 | $48.00 |
| Harbor Line | 7 | $52.50 |
| Coastal Express | 3 | $61.25 |`;

  protected readonly lanes = `| Lane | Origin | Destination | Transit | Carrier | Service | Cost per pallet |
| --- | --- | --- | ---: | --- | --- | ---: |
| 1042 | Santos | Rotterdam | 18 days | Harbor Line | Ocean, consolidated | $214.00 |
| 1043 | Santos | Hamburg | 19 days | Coastal Express | Ocean, full container | $231.50 |`;
}
