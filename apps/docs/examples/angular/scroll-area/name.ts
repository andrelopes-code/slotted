import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-name',
  imports: [SlHeading, SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      <div slStack [gap]="1">
        <span slText size="sm" weight="semibold">messages.label</span>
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
        <h2 slHeading id="scroll-area-name-heading" size="sm">Pickup windows</h2>
        <div slScrollArea labelledBy="scroll-area-name-heading" maxBlockSize="5rem">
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
        <span slText size="sm" weight="semibold">Content that fits</span>
        <div slScrollArea maxBlockSize="5rem" [messages]="{ label: 'Dock slots' }">
          <div slScrollAreaContent>
            <span slText size="sm">Dock 2 · 08:00</span>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaName {
  protected readonly cutoffs = [
    'Northwind Freight · 17:00',
    'Harbor Parcel · 17:30',
    'Alpine Express · 16:45',
    'Meridian Cargo · 18:00',
    'Baltic Lines · 15:30',
    'Coastal Courier · 17:15',
  ];
}
