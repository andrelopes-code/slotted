import { Component } from '@angular/core';
import { SlLink } from '@slotted/angular/link';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-keyboard',
  imports: [SlLink, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">tabbable</span>
        <div slScrollArea maxBlockSize="5rem" [messages]="{ label: 'Carrier cutoffs' }">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              @for (line of cutoffs; track line) {
                <span slText size="sm">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>

      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">tabbable false</span>
        <div slScrollArea maxBlockSize="5rem" [tabbable]="false">
          <div slScrollAreaContent>
            <div slStack [gap]="1">
              <a slLink href="#carrier-portal">Open the carrier portal</a>
              @for (line of cutoffs; track line) {
                <span slText size="sm">{{ line }}</span>
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaKeyboardExample {
  protected readonly cutoffs = [
    'Northwind Freight · 17:00',
    'Harbor Parcel · 17:30',
    'Alpine Express · 16:45',
    'Meridian Cargo · 18:00',
    'Baltic Lines · 15:30',
    'Coastal Courier · 17:15',
  ];
}
