import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import type { ScrollAreaScrollEvent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const TARGET = 8;

@Component({
  selector: 'app-scroll-area-handle',
  imports: [SlButton, SlInline, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slInline [gap]="2">
        <button slButton variant="outline" (click)="area.scrollToEdge('block-end')">
          To the end
        </button>
        <button slButton variant="outline" (click)="area.scrollToEdge('block-start')">
          To the start
        </button>
        <button slButton variant="outline" (click)="reveal(area)">Reveal aisle 09</button>
      </div>

      <section
        slScrollArea
        #area="slScrollArea"
        maxBlockSize="7rem"
        [messages]="{ label: 'Count schedule' }"
        (scrollChange)="report($event)"
      >
        <div slScrollAreaContent>
          <div slStack [gap]="1">
            @for (aisle of aisles; track aisle) {
              <div #row>
                <span slText size="sm">{{ aisle }}</span>
              </div>
            }
          </div>
        </div>
      </section>

      <span slText size="sm" tone="muted">Scrolled {{ block() }}px from the start</span>
    </div>
  `,
})
export class ScrollAreaHandleExample {
  protected readonly block = signal(0);
  private readonly rows = viewChildren<ElementRef<HTMLElement>>('row');

  protected readonly aisles = [
    'Aisle 01 · 120 locations',
    'Aisle 02 · 96 locations',
    'Aisle 03 · 144 locations',
    'Aisle 04 · 88 locations',
    'Aisle 05 · 120 locations',
    'Aisle 06 · 72 locations',
    'Aisle 07 · 110 locations',
    'Aisle 08 · 64 locations',
    'Aisle 09 · 132 locations',
    'Aisle 10 · 96 locations',
    'Aisle 11 · 80 locations',
    'Aisle 12 · 104 locations',
  ];

  protected reveal(area: SlScrollArea) {
    const row = this.rows()[TARGET];
    if (row) area.reveal(row.nativeElement);
  }

  protected report(event: ScrollAreaScrollEvent) {
    this.block.set(Math.round(event.position.block));
  }
}
