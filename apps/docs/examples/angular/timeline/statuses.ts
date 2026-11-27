import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-statuses',
  imports: [SlStack, SlText, SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slStack [gap]="6">
      <div slStack [gap]="2">
        <p slText weight="semibold">oldest-first</p>
        <div slTimeline autoComplete label="Parcel NW-5521" tone="accent">
          <ol slTimelineList>
            @for (stage of stages; track stage.title) {
              <li
                slTimelineItem
                [current]="stage.current"
                [loading]="stage.loading"
                [title]="stage.title"
              ></li>
            }
          </ol>
        </div>
      </div>

      <div slStack [gap]="2">
        <p slText weight="semibold">newest-first</p>
        <div slTimeline autoComplete label="Parcel NW-5521" order="newest-first" tone="accent">
          <ol slTimelineList>
            @for (stage of newestFirst; track stage.title) {
              <li
                slTimelineItem
                [current]="stage.current"
                [loading]="stage.loading"
                [title]="stage.title"
              ></li>
            }
          </ol>
        </div>
      </div>
    </div>
  `,
})
export class TimelineStatusesExample {
  readonly stages = [
    { title: 'Order confirmed' },
    { title: 'Packed at the Reno warehouse' },
    { current: true, title: 'In transit' },
    { loading: true, title: 'Customs review' },
    { title: 'Delivered' },
  ];

  readonly newestFirst = [...this.stages].reverse();
}
