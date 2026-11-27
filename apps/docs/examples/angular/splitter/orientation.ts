import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-orientation',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slInline align="stretch" [gap]="0" style="block-size: 16rem">
      <aside
        style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.3) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
      >
        <div slStack [gap]="1">
          <h2 slHeading size="md">Warehouses</h2>
          <span slText size="sm" tone="muted">Reno, Dallas, Newark</span>
        </div>
      </aside>
      <div
        slSplitter
        aria-label="Resize the warehouse list"
        orientation="vertical"
        [value]="0.3"
      ></div>
      <div slStack [gap]="0" style="flex: 1; min-inline-size: 0">
        <section
          style="box-sizing: border-box; flex: none; block-size: calc(var(--slotted-splitter-value, 0.5) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Pick queue</h2>
            <span slText size="sm" tone="muted">18 orders, oldest 40 minutes</span>
          </div>
        </section>
        <div
          slSplitter
          aria-label="Resize the pick queue"
          orientation="horizontal"
          [value]="0.5"
        ></div>
        <section
          style="box-sizing: border-box; flex: 1; min-block-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Packing</h2>
            <span slText size="sm" tone="muted">7 orders at the stations</span>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class SplitterOrientationExample {}
