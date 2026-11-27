import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-sizes',
  imports: [SlStack, SlText, SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slStack [gap]="6">
      @for (size of sizes; track size) {
        <div slStack [gap]="2">
          <p slText weight="semibold">{{ size }}</p>
          <div slTimeline label="Cycle count CC-0912" [size]="size">
            <ol slTimelineList>
              <li
                slTimelineItem
                description="Aisle 14, 212 locations."
                time="2026-09-12T07:30:00"
                title="Count started"
              ></li>
              <li
                slTimelineItem
                description="9 locations differ from the system."
                time="2026-09-12T11:05:00"
                title="Count submitted"
              ></li>
            </ol>
          </div>
        </div>
      }
    </div>
  `,
})
export class TimelineSizesExample {
  readonly sizes = ['sm', 'md', 'lg'] as const;
}
