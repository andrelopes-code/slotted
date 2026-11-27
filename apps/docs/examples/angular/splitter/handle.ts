import { Component } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-handle',
  imports: [SlButton, SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline [gap]="2">
        <button slButton variant="outline" (click)="bar.collapse()">Collapse</button>
        <button slButton variant="outline" (click)="bar.expand()">Expand</button>
        <button slButton variant="outline" (click)="bar.reset()">Reset</button>
      </div>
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
          #bar="slSplitter"
          aria-label="Resize the order list"
          collapsible
          [defaultValue]="0.3"
          [value]="0.3"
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
export class SplitterHandleExample {}
