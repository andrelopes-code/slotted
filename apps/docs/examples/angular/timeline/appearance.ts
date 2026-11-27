import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-appearance',
  imports: [SlStack, SlText, SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slStack [gap]="6">
      @for (row of rows; track row.variant) {
        <div slStack [gap]="2">
          <p slText weight="semibold">{{ row.variant }}</p>
          <div slTimeline label="Order SO-7714" [variant]="row.variant">
            <ol slTimelineList>
              @for (event of row.events; track event.title) {
                <li slTimelineItem [title]="event.title" [tone]="event.tone"></li>
              }
            </ol>
          </div>
        </div>
      }
    </div>
  `,
})
export class TimelineAppearanceExample {
  readonly rows = [
    {
      events: [
        { title: 'Quote approved', tone: 'accent' },
        { title: 'Payment received', tone: 'success' },
      ],
      variant: 'solid',
    },
    {
      events: [
        { title: 'Shipment delayed', tone: 'warning' },
        { title: 'Carrier notified', tone: 'info' },
      ],
      variant: 'outline',
    },
    {
      events: [
        { title: 'Payment failed', tone: 'danger' },
        { title: 'Reminder sent', tone: 'secondary' },
      ],
      variant: 'subtle',
    },
    {
      events: [
        { title: 'Stock counted', tone: 'success' },
        { title: 'Variance found', tone: 'danger' },
      ],
      variant: 'plain',
    },
  ] as const;
}
