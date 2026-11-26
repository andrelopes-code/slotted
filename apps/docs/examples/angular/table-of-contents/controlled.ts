import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-table-of-contents-controlled',
  imports: [SlButton, SlInline, SlStack, SlTableOfContents, SlText],
  template: `
    <div slStack [gap]="3">
      <nav
        slTableOfContents
        [(open)]="open"
        [(value)]="value"
        [items]="items"
        label="Purchase order PO-4417"
        layout="collapsed"
      ></nav>
      <p slText size="sm" tone="muted">
        Current: {{ value() ?? 'none' }}. The list is {{ open() ? 'open' : 'closed' }}.
      </p>
      <div slInline>
        <button slButton type="button" (click)="open.set(true)">Open the list</button>
      </div>
    </div>
  `,
})
export class TableOfContentsControlled {
  protected readonly value = signal<string | null>('ctrl-line-items');
  protected readonly open = signal(false);

  protected readonly items = [
    { id: 'ctrl-overview', label: 'Overview' },
    { id: 'ctrl-line-items', label: 'Line items' },
    { id: 'ctrl-approvals', label: 'Approvals' },
    { id: 'ctrl-payment-terms', label: 'Payment terms' },
  ];
}
