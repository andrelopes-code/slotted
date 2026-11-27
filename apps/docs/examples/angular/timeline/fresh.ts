import { Component, computed, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-fresh',
  imports: [SlButton, SlInline, SlStack, SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div slStack [gap]="4">
      <div
        slTimeline
        label="Packing activity"
        mode="feed"
        order="newest-first"
        [freshCount]="arrived() - revealed()"
        (revealRequest)="revealed.set(arrived())"
      >
        <div slTimelineList>
          @for (event of events(); track event.time) {
            <article slTimelineItem [time]="event.time" [title]="event.title"></article>
          }
        </div>
      </div>

      <div slInline>
        <button
          slButton
          type="button"
          [disabled]="arrived() === incoming.length"
          (click)="arrived.set(arrived() + 1)"
        >
          Receive an event
        </button>
      </div>
    </div>
  `,
})
export class TimelineFreshExample {
  readonly loaded = [
    { time: '2026-09-14T10:05:00', title: 'Order SO-7702 packed' },
    { time: '2026-09-14T09:40:00', title: 'Order SO-7701 picked' },
    { time: '2026-09-14T09:15:00', title: 'Wave 42 released' },
  ];

  readonly incoming = [
    { time: '2026-09-14T10:20:00', title: 'Order SO-7703 packed' },
    { time: '2026-09-14T10:35:00', title: 'Order SO-7704 packed' },
    { time: '2026-09-14T10:50:00', title: 'Order SO-7705 packed' },
  ];

  readonly arrived = signal(2);
  readonly revealed = signal(0);
  readonly events = computed(() => [
    ...this.incoming.slice(0, this.revealed()).reverse(),
    ...this.loaded,
  ]);
}
