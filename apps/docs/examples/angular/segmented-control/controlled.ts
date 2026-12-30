import { Component, signal } from '@angular/core';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-segmented-control-controlled',
  imports: [SlSegment, SlSegmentedControl, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slSegmentedControl
        aria-label="Order SO-10482 status"
        [value]="status()"
        (valueChangeRequest)="change($event)"
      >
        <label slSegment value="packed">Packed</label>
        <label slSegment value="shipped">Shipped</label>
        <label slSegment value="delivered">Delivered</label>
      </div>
      <p slText size="sm" tone="muted">
        SO-10482 is {{ status() }}. A delivered order stays delivered.
      </p>
    </div>
  `,
})
export class SegmentedControlControlled {
  protected readonly status = signal('packed');

  protected change(request: {
    value: string | undefined;
    previous: string | undefined;
    cancel(): void;
  }) {
    if (request.previous === 'delivered') request.cancel();
    else this.status.set(request.value ?? 'packed');
  }
}
