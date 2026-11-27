import { Component } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { provideSplitterDefaults, SlSplitter } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-defaults',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  providers: [provideSplitterDefaults({ min: '200px' })],
  template: `
    <div slStack [gap]="4">
      <div slInline align="stretch" [gap]="0" style="block-size: 6rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.5) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Inbound</h2>
            <span slText size="sm" tone="muted">Floor from the provider: 200px</span>
          </div>
        </aside>
        <div slSplitter aria-label="Resize the inbound list" [value]="0.5"></div>
        <section
          style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Receiving dock 3</h2>
            <span slText size="sm" tone="muted">4 pallets expected before noon</span>
          </div>
        </section>
      </div>
      <div slInline align="stretch" [gap]="0" style="block-size: 6rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.5) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Outbound</h2>
            <span slText size="sm" tone="muted">Its own floor: 5%</span>
          </div>
        </aside>
        <div slSplitter aria-label="Resize the outbound list" [min]="0.05" [value]="0.5"></div>
        <section
          style="box-sizing: border-box; flex: 1; min-inline-size: 0; overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Shipping dock 1</h2>
            <span slText size="sm" tone="muted">9 parcels staged</span>
          </div>
        </section>
      </div>
    </div>
  `,
})
export class SplitterDefaultsExample {}
