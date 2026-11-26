import { Component } from '@angular/core';
import { nestOutline } from '@slotted/core/outline';
import { SlScrollArea } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';
import { SlHeading, SlHeadingLevel, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-table-of-contents-basic',
  imports: [SlHeading, SlHeadingLevel, SlScrollArea, SlStack, SlTableOfContents, SlText],
  template: `
    <div slStack [gap]="4">
      <nav slTableOfContents [items]="items" label="On this page"></nav>
      <div slScrollArea maxBlockSize="10rem">
        <div slStack slHeadingLevel [gap]="5">
          @for (section of sections; track section.id) {
            <div slStack [gap]="1">
              @if (section.level === 2) {
                <h2 slHeading [id]="section.id">{{ section.label }}</h2>
              } @else {
                <h3 slHeading [id]="section.id">{{ section.label }}</h3>
              }
              <p slText size="sm" tone="muted">{{ section.body }}</p>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class TableOfContentsBasic {
  protected readonly sections = [
    {
      id: 'returns-window',
      label: 'Return window',
      level: 2,
      body: 'An order can be returned within 30 days of delivery.',
    },
    {
      id: 'returns-condition',
      label: 'Condition of the goods',
      level: 3,
      body: 'Goods come back unused and in the original packaging.',
    },
    {
      id: 'returns-refunds',
      label: 'Refunds',
      level: 2,
      body: 'A refund goes to the payment method used for the order.',
    },
    {
      id: 'returns-timing',
      label: 'Refund timing',
      level: 3,
      body: 'The refund posts within 5 business days after the warehouse receives the goods.',
    },
    {
      id: 'returns-exceptions',
      label: 'Exceptions',
      level: 2,
      body: 'Perishable goods and made-to-order items cannot be returned.',
    },
  ] as const;

  protected readonly items = nestOutline(this.sections);
}
