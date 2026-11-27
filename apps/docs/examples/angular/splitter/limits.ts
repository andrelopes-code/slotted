import { Component, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-limits',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <span slText size="sm" tone="muted">
        Reported {{ percent(value()) }}%, never below 200px or above 60%
      </span>
      <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.4) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Navigation</h2>
            <span slText size="sm" tone="muted">Orders, stock, returns</span>
          </div>
        </aside>
        <div
          slSplitter
          aria-label="Resize the navigation"
          [max]="0.6"
          min="200px"
          [(value)]="value"
        ></div>
        <section
          style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Stock levels</h2>
            <span slText size="sm" tone="muted">1,284 SKUs across 3 warehouses</span>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class SplitterLimits {
  protected readonly value = signal(0.4);

  protected percent(fraction: number) {
    return Math.round(fraction * 100);
  }
}
