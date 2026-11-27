import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-fade',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (fade of fades; track fade) {
        <div slStack [gap]="1">
          <span slText size="sm" weight="semibold">{{ fade }}</span>
          <div
            slScrollArea
            maxBlockSize="5rem"
            [fade]="fade"
            [messages]="{ label: 'Carrier pickups, fade ' + fade }"
          >
            <div slScrollAreaContent>
              <div slStack [gap]="1">
                @for (carrier of carriers; track carrier) {
                  <span slText size="sm">{{ carrier }}</span>
                }
              </div>
            </div>
          </div>
        </div>
      }
    </div>
  `,
})
export class ScrollAreaFadeExample {
  protected readonly fades = ['both', 'end', 'none'] as const;

  protected readonly carriers = [
    'Northwind Freight · pickup 08:30',
    'Harbor Parcel · pickup 10:00',
    'Alpine Express · pickup 11:15',
    'Meridian Cargo · pickup 13:00',
    'Baltic Lines · pickup 14:45',
    'Coastal Courier · pickup 16:20',
    'Summit Logistics · pickup 17:30',
    'Delta Transit · pickup 18:00',
  ];
}
