import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-disabled',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
      <aside
        style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.3) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Price list</h2>
          <span slText size="sm" tone="muted">Locked while the quarter closes</span>
        </div>
      </aside>
      <div slSplitter aria-label="Resize the price list" disabled [value]="0.3"></div>
      <section
        style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Q4 wholesale</h2>
          <span slText size="sm" tone="muted">214 products, effective Jan 1</span>
        </div>
      </section>
    </div>
  `,
})
export class SplitterDisabled {}
