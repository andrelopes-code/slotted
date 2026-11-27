import { Component } from '@angular/core';
import {
  provideScrollAreaDefaults,
  SlScrollArea,
  SlScrollAreaContent,
} from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-defaults',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  providers: [provideScrollAreaDefaults({ fade: 'end', scrollbars: 'hover' })],
  template: `
    <div slStack [gap]="3">
      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">From the provider</span>
        <div
          slScrollArea
          maxBlockSize="5rem"
          [messages]="{ label: 'Shipments, provider defaults' }"
        >
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (line of shipments; track line) {
                <span slText size="sm">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">fade both, scrollbars auto</span>
        <div
          slScrollArea
          fade="both"
          maxBlockSize="5rem"
          [messages]="{ label: 'Shipments, own values' }"
          scrollbars="auto"
        >
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (line of shipments; track line) {
                <span slText size="sm">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaDefaultsExample {
  protected readonly shipments = [
    'SH-20418 · Rotterdam · In transit',
    'SH-20419 · Hamburg · Loading',
    'SH-20420 · Antwerp · Delivered',
    'SH-20421 · Lyon · In transit',
    'SH-20422 · Milan · Held at customs',
    'SH-20423 · Madrid · Loading',
  ];
}
