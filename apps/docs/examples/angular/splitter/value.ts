import { Component, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-value',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <span slText size="sm" tone="muted">
        Moving at {{ percent(value()) }}%, last released at {{ percent(settled()) }}%
      </span>
      <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.3) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Open orders</h2>
            <span slText size="sm" tone="muted">42 waiting to ship</span>
          </div>
        </aside>
        <div
          slSplitter
          aria-label="Resize the order list"
          [(value)]="value"
          (resizeEnd)="settled.set($event)"
        ></div>
        <section
          style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">NW-10482</h2>
            <span slText size="sm" tone="muted">Harbor Outfitters, 3 lines, ships Friday</span>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class SplitterValue {
  protected readonly value = signal(0.3);
  protected readonly settled = signal(0.3);

  protected percent(fraction: number) {
    return Math.round(fraction * 100);
  }
}
