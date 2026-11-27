import { Component } from '@angular/core';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-orientation',
  imports: [SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slTimeline autoComplete label="Purchase order PO-3310" orientation="horizontal">
      <ol slTimelineList>
        <li
          slTimelineItem
          description="Ana Ribeiro"
          time="2026-09-02T09:00:00"
          title="Requested"
        ></li>
        <li
          slTimelineItem
          description="Marcus Webb"
          time="2026-09-03T15:20:00"
          title="Approved"
        ></li>
        <li
          slTimelineItem
          current
          description="Delmar Supply"
          time="2026-09-04T08:45:00"
          title="Ordered"
        ></li>
        <li slTimelineItem description="Dock 2, Reno" title="Received"></li>
      </ol>
    </div>
  `,
})
export class TimelineOrientationExample {}
