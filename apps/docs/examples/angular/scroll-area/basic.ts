import { Component } from '@angular/core';
import { SlScrollArea, SlScrollAreaContent } from '@slotted/angular/scroll-area';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-scroll-area-basic',
  imports: [SlScrollArea, SlScrollAreaContent, SlStack, SlText],
  template: `
    <div slScrollArea maxBlockSize="14rem" [messages]="{ label: 'Warehouse notices' }">
      <div slScrollAreaContent>
        <div slStack [gap]="4">
          @for (notice of notices; track notice.title) {
            <div slStack [gap]="1">
              <span slText size="sm" weight="semibold">{{ notice.title }}</span>
              <span slText size="sm" tone="muted">{{ notice.body }}</span>
            </div>
          }
        </div>
      </div>
    </div>
  `,
})
export class ScrollAreaBasic {
  protected readonly notices = [
    {
      title: 'Dock 4 closed on Thursday',
      body: 'Resurfacing runs from 06:00 to 14:00. Inbound trucks move to docks 2 and 3.',
    },
    {
      title: 'Cycle count in aisle 12',
      body: 'Counting starts at 22:00 on Friday. Pick faces in aisle 12 stay frozen until 04:00.',
    },
    {
      title: 'Carrier cutoff moved',
      body: 'Parcel pickups now close at 17:30 instead of 18:00 for every regional carrier.',
    },
    {
      title: 'Cold room 2 alarm test',
      body: 'The temperature alarm is tested on Monday at 09:00. No action is needed on the floor.',
    },
    {
      title: 'New reorder points',
      body: 'Reorder points for 340 products were recalculated from the last 90 days of demand.',
    },
    {
      title: 'Returns restocked daily',
      body: 'Returns received before 15:00 are back on the shelf the same day.',
    },
  ];
}
