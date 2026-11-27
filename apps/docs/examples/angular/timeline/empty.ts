import { Component } from '@angular/core';
import {
  SlResultState,
  SlResultStateContent,
  SlResultStateDescription,
  SlResultStateTitle,
} from '@slotted/angular/result-state';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineEmpty, SlTimelineList } from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-empty',
  imports: [
    SlResultState,
    SlResultStateContent,
    SlResultStateDescription,
    SlResultStateTitle,
    SlStack,
    SlText,
    SlTimeline,
    SlTimelineEmpty,
    SlTimelineList,
  ],
  template: `
    <div slStack [gap]="6">
      <div slStack [gap]="2">
        <p slText weight="semibold">Default message</p>
        <div slTimeline label="Supplier activity">
          <ol slTimelineList></ol>
        </div>
      </div>

      <div slStack [gap]="2">
        <p slText weight="semibold">Custom content</p>
        <div slTimeline label="Supplier activity">
          <ol slTimelineList></ol>
          <section slTimelineEmpty slResultState>
            <div slResultStateContent>
              <div slResultStateTitle>No activity this week</div>
              <p slResultStateDescription>
                Orders, receipts and invoices for Delmar Supply appear here.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  `,
})
export class TimelineEmptyExample {}
