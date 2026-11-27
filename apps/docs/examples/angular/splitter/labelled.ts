import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-labelled',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
      <aside
        #region
        style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.3) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading id="receivables-heading" size="md">Accounts receivable</h2>
          <span slText size="sm" tone="muted">14 overdue, 32 due in 7 days</span>
        </div>
      </aside>
      <div slSplitter aria-labelledby="receivables-heading" [for]="region" [value]="0.3"></div>
      <section
        style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Invoice INV-2291</h2>
          <span slText size="sm" tone="muted">Harbor Outfitters, due Dec 12</span>
        </div>
      </section>
    </div>
  `,
})
export class SplitterLabelled {}
