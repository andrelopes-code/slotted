import { Component, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-snap-points',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <span slText size="sm" tone="muted">
        Released at {{ percent(released()) }}%, stops at 25%, 50% and 75%
      </span>
      <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.5) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Carriers</h2>
            <span slText size="sm" tone="muted">Northwind Freight, Harbor Line</span>
          </div>
        </aside>
        <div
          slSplitter
          aria-label="Resize the carrier list"
          [snapPoints]="[0.25, 0.5, 0.75]"
          [value]="0.5"
          (resizeEnd)="released.set($event)"
        ></div>
        <section
          style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Pickup windows</h2>
            <span slText size="sm" tone="muted">6 booked today, 2 open</span>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class SplitterSnapPoints {
  protected readonly released = signal(0.5);

  protected percent(fraction: number) {
    return Math.round(fraction * 100);
  }
}
