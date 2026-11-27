import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { matchRanges } from '@slotted/core/highlight';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const CLAUSE =
  'Supplier agreement: the supplier delivers within ten days, the supplier invoices monthly, and Supplier audit rights apply.';
const TOTAL = matchRanges(CLAUSE, 'supplier').length;

@Component({
  selector: 'app-highlight-current',
  imports: [SlButton, SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slInline justify="between">
        <span slText size="sm" tone="muted">{{ current() + 1 + ' of ' + total }}</span>
        <div slInline [gap]="2">
          <button slButton size="sm" tone="secondary" variant="outline" (click)="previous()">
            Previous
          </button>
          <button slButton size="sm" tone="secondary" variant="outline" (click)="next()">
            Next
          </button>
        </div>
      </div>
      <span slHighlight query="supplier" [current]="current()" [text]="clause"></span>
    </div>
  `,
})
export class HighlightCurrent {
  protected readonly clause = CLAUSE;
  protected readonly total = TOTAL;
  protected readonly current = signal(1);

  protected previous() {
    this.current.update((index) => (index + TOTAL - 1) % TOTAL);
  }

  protected next() {
    this.current.update((index) => (index + 1) % TOTAL);
  }
}
