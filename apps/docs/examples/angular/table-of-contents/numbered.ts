import { Component } from '@angular/core';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-numbered',
  imports: [SlTableOfContents],
  template: `
    <nav
      slTableOfContents
      value="clause-invoicing"
      [items]="clauses"
      label="Clauses"
      numbered
    ></nav>
  `,
})
export class TableOfContentsNumbered {
  protected readonly clauses = [
    {
      id: 'clause-scope',
      label: 'Scope and definitions used in this supply agreement',
      children: [
        { id: 'clause-parties', label: 'Parties' },
        { id: 'clause-terms', label: 'Defined terms' },
      ],
    },
    {
      id: 'clause-pricing',
      label: 'Pricing and payment',
      children: [
        { id: 'clause-invoicing', label: 'Invoicing' },
        { id: 'clause-late', label: 'Late payment' },
      ],
    },
    {
      id: 'clause-delivery',
      label: 'Delivery',
      children: [{ id: 'clause-annex', label: 'Annex REF-2026-09-16-INDUSTRIAL-RETURN-000482915' }],
    },
  ];
}
