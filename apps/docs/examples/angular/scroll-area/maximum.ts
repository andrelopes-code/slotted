import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import type { ScrollEdgesState } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SHIPMENTS = [
  'SH-20418 · Rotterdam · In transit',
  'SH-20419 · Hamburg · Loading',
  'SH-20420 · Antwerp · Delivered',
  'SH-20421 · Lyon · In transit',
  'SH-20422 · Milan · Held at customs',
  'SH-20423 · Madrid · Loading',
  'SH-20424 · Lisbon · In transit',
  'SH-20425 · Porto · Delivered',
];

@Component({
  selector: 'app-scroll-area-maximum',
  imports: [SlButton, SlInline, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline [gap]="2">
        <button slButton variant="outline" [disabled]="count() === total" (click)="add()">
          Add shipment
        </button>
        <button slButton variant="outline" [disabled]="count() === 1" (click)="remove()">
          Remove shipment
        </button>
      </div>

      <div
        slScrollArea
        maxBlockSize="5.5rem"
        [messages]="{ label: 'Open shipments' }"
        (overflowChange)="report($event)"
      >
        <div slScrollAreaContent>
          <div slStack [gap]="1">
            @for (line of shown(); track line) {
              <span slText size="sm">{{ line }}</span>
            }
          </div>
        </div>
      </div>

      <span slText size="sm" tone="muted">
        {{ count() }} shipments · {{ overflowing() ? 'scrolls' : 'fits' }}
      </span>
    </div>
  `,
})
export class ScrollAreaMaximum {
  protected readonly total = SHIPMENTS.length;
  protected readonly count = signal(2);
  protected readonly overflowing = signal(false);
  protected readonly shown = computed(() => SHIPMENTS.slice(0, this.count()));

  protected add() {
    this.count.update((count) => count + 1);
  }

  protected remove() {
    this.count.update((count) => count - 1);
  }

  protected report(state: ScrollEdgesState) {
    this.overflowing.set(state.block.overflowing);
  }
}
