import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import {
  provideTimelineDefaults,
  SlTimeline,
  SlTimelineGroup,
  SlTimelineGroupList,
  SlTimelineItem,
  SlTimelineList,
} from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-groups',
  imports: [
    SlButton,
    SlInline,
    SlStack,
    SlTimeline,
    SlTimelineGroup,
    SlTimelineGroupList,
    SlTimelineItem,
    SlTimelineList,
  ],
  providers: [provideTimelineDefaults({ level: 4 })],
  template: `
    <div slStack [gap]="4">
      <div slTimeline label="Shipment SH-9021 history" order="newest-first">
        <ol slTimelineList>
          <li slTimelineGroup collapsible label="Today">
            <ol slTimelineGroupList>
              <li slTimelineItem time="2026-09-14T09:50:00" title="Out for delivery"></li>
              <li slTimelineItem time="2026-09-14T06:15:00" title="Arrived at the Seattle hub"></li>
            </ol>
          </li>

          <li
            slTimelineGroup
            collapsible
            label="Last week"
            [open]="lastWeekOpen()"
            (openChangeRequest)="lastWeekOpen.set($event.value)"
          >
            <ol slTimelineGroupList>
              <li slTimelineItem time="2026-09-10T16:40:00" title="Left the Reno warehouse"></li>
              <li slTimelineItem time="2026-09-09T13:00:00" title="Picked up by the carrier"></li>
            </ol>
          </li>

          <li slTimelineGroup label="Earlier">
            <ol slTimelineGroupList>
              <li slTimelineItem time="2026-09-02T10:20:00" title="Order confirmed"></li>
            </ol>
          </li>
        </ol>
      </div>

      <div slInline>
        <button slButton type="button" (click)="lastWeekOpen.set(!lastWeekOpen())">
          Toggle last week
        </button>
      </div>
    </div>
  `,
})
export class TimelineGroupsExample {
  readonly lastWeekOpen = signal(false);
}
