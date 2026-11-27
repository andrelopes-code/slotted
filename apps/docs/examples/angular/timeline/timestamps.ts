import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-timestamps',
  imports: [SlStack, SlText, SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slStack [gap]="6">
      @for (zone of zones; track zone) {
        <div slStack [gap]="2">
          <p slText weight="semibold">{{ zone }}</p>
          <div slTimeline label="Invoice INV-4821" locale="en-US" [timeZone]="zone">
            <ol slTimelineList>
              <li
                slTimelineItem
                time="2026-09-14T09:30:00"
                title="Approved (wall-clock value)"
              ></li>
              <li slTimelineItem time="2026-09-14T14:00:00Z" title="Paid (instant)"></li>
            </ol>
          </div>
        </div>
      }

      <div slStack [gap]="2">
        <p slText weight="semibold">relative</p>
        <div slTimeline label="Invoice INV-4821" locale="en-US" timeFormat="relative" [now]="now">
          <ol slTimelineList>
            <li slTimelineItem time="2026-09-13T15:00:00Z" title="Reminder sent"></li>
            <li slTimelineItem time="2026-09-14T12:30:00Z" title="Payment received"></li>
            <li
              slTimelineItem
              time="2026-09-30T18:00:00Z"
              timeLabel="Sep 30, close of business"
              title="Month-end close"
            ></li>
          </ol>
        </div>
      </div>
    </div>
  `,
})
export class TimelineTimestampsExample {
  readonly zones = ['America/Sao_Paulo', 'America/New_York'];
  readonly now = Date.UTC(2026, 8, 14, 15, 0);
}
