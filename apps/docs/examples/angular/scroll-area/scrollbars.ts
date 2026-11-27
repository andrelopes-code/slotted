import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SHIPMENTS = [
  'SH-20418 · Rotterdam · In transit',
  'SH-20419 · Hamburg · Loading',
  'SH-20420 · Antwerp · Delivered',
  'SH-20421 · Lyon · In transit',
  'SH-20422 · Milan · Held at customs',
  'SH-20423 · Madrid · Loading',
];

@Component({
  selector: 'app-scroll-area-scrollbars',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (area of areas; track area.scrollbars) {
        <div slStack [gap]="1">
          <span slText size="sm" weight="semibold">{{ area.scrollbars }}</span>
          <div
            slScrollArea
            maxBlockSize="4.5rem"
            [messages]="{ label: 'Shipments, scrollbars ' + area.scrollbars }"
            [scrollbars]="area.scrollbars"
          >
            <div slScrollAreaContent>
              <div slStack [gap]="1">
                @for (line of area.lines; track line) {
                  <span slText size="sm">{{ line }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ScrollAreaScrollbarsExample {
  protected readonly areas = [
    { scrollbars: 'auto', lines: SHIPMENTS },
    { scrollbars: 'always', lines: SHIPMENTS.slice(0, 2) },
    { scrollbars: 'hover', lines: SHIPMENTS },
    { scrollbars: 'none', lines: SHIPMENTS },
  ] as const;
}
