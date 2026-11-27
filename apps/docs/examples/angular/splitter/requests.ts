import { Component, signal } from '@angular/core';
import { SlInline } from '@slotted/angular/inline';
import { SlSplitter, type SplitterValueRequest } from '@slotted/angular/splitter';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-splitter-requests',
  imports: [SlHeading, SlInline, SlSplitter, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <span slText size="sm" tone="muted">Last request: {{ last() }}</span>
      <div slInline align="stretch" [gap]="0" style="block-size: 10rem">
        <aside
          style="box-sizing: border-box; flex: none; inline-size: calc(var(--slotted-splitter-value, 0.3) * 100%); overflow: hidden; padding: var(--slotted-space-4)"
        >
          <div slStack [gap]="1">
            <h2 slHeading size="md">Open orders</h2>
            <span slText size="sm" tone="muted">Capped at half of the container</span>
          </div>
        </aside>
        <div
          slSplitter
          aria-label="Resize the order list"
          [value]="0.3"
          (valueChangeRequest)="review($event)"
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
export class SplitterRequests {
  protected readonly last = signal('none');

  protected review(request: SplitterValueRequest) {
    const refused = request.value > 0.5;
    this.last.set(
      `${request.reason} to ${Math.round(request.value * 100)}%${refused ? ', refused' : ''}`,
    );
    if (refused) request.cancel();
  }
}
