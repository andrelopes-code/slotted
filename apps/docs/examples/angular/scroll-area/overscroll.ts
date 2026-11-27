import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-overscroll',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (overscroll of overscrolls; track overscroll) {
        <div slStack [gap]="1">
          <span slText size="sm" weight="semibold">{{ overscroll }}</span>
          <div
            slScrollArea
            maxBlockSize="4.5rem"
            [messages]="{ label: 'Pick lists, overscroll ' + overscroll }"
            [overscroll]="overscroll"
          >
            <div slScrollAreaContent>
              <div slStack [gap]="1">
                @for (pick of picks; track pick) {
                  <span slText size="sm">{{ pick }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ScrollAreaOverscrollExample {
  protected readonly overscrolls = ['contain', 'auto', 'none'] as const;

  protected readonly picks = [
    'Aisle 01 · 14 lines',
    'Aisle 02 · 9 lines',
    'Aisle 03 · 22 lines',
    'Aisle 04 · 6 lines',
    'Aisle 05 · 17 lines',
    'Aisle 06 · 11 lines',
    'Aisle 07 · 3 lines',
    'Aisle 08 · 19 lines',
  ];
}
