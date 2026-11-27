import { Component } from '@angular/core';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-basic',
  imports: [SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slTimeline autoComplete label="Invoice INV-4821 activity">
      <ol slTimelineList>
        <li
          slTimelineItem
          actor="Ana Ribeiro"
          description="Draft for Solaris Freight, $18,240.00."
          time="2026-09-08T09:12:00"
          title="Invoice created"
        ></li>
        <li
          slTimelineItem
          actor="Marcus Webb"
          description="Sent to the accounts payable team."
          time="2026-09-09T14:05:00"
          title="Invoice sent"
        ></li>
        <li
          slTimelineItem
          current
          description="Bank transfer, reference 20260914-0042."
          time="2026-09-14T10:32:00"
          title="Payment received"
          tone="success"
        ></li>
        <li slTimelineItem description="Waits for the month-end close." title="Reconciled"></li>
      </ol>
    </div>
  `,
})
export class TimelineBasicExample {}
