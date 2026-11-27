import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-two-bars',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
      <aside
        #toc
        style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.25) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Contents</h2>
          <span slText size="sm" tone="muted">Reconciliation, posting</span>
        </div>
      </aside>
      <div
        slSplitter
        aria-label="Resize the contents"
        [for]="toc"
        [max]="0.4"
        min="180px"
        [value]="0.25"
      ></div>
      <section
        style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Reconciliation procedure</h2>
          <span slText size="sm" tone="muted">Match each bank line to an invoice</span>
        </div>
      </section>
      <div
        slSplitter
        aria-label="Resize the notes"
        [for]="notes"
        [max]="0.85"
        [min]="0.5"
        [value]="0.75"
      ></div>
      <aside
        #notes
        style="box-sizing: border-box; flex: none; inline-size: calc((1 - var(--slotted-splitter-value, 0.75)) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Notes</h2>
          <span slText size="sm" tone="muted">Reviewed by Audit on Sep 8</span>
        </div>
      </aside>
    </div>
  `,
})
export class SplitterTwoBars {}
