import { Component, computed, signal } from '@angular/core';
import { SlTimeline, SlTimelineItem, SlTimelineList } from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-feed',
  imports: [SlTimeline, SlTimelineItem, SlTimelineList],
  template: `
    <div
      slTimeline
      label="Warehouse activity"
      mode="feed"
      order="newest-first"
      [count]="events.length"
      [growing]="growing()"
      [loading]="loading()"
      (loadMoreRequest)="loadMore()"
    >
      <div slTimelineList>
        @for (event of visible(); track event.time) {
          <article
            slTimelineItem
            [actor]="event.actor"
            [time]="event.time"
            [title]="event.title"
          ></article>
        }
      </div>
    </div>
  `,
})
export class TimelineFeedExample {
  readonly events = [
    { actor: 'Ana Ribeiro', time: '2026-09-14T10:40:00', title: 'Receiving closed on dock 2' },
    { actor: 'Marcus Webb', time: '2026-09-14T09:55:00', title: 'Pallet P-3381 moved to aisle 9' },
    { actor: 'Ana Ribeiro', time: '2026-09-14T09:10:00', title: 'Cycle count CC-0912 started' },
    { actor: 'Priya Nair', time: '2026-09-14T08:30:00', title: 'Carrier Delmar checked in' },
    { actor: 'Marcus Webb', time: '2026-09-13T17:45:00', title: 'Outbound wave 41 released' },
    { actor: 'Priya Nair', time: '2026-09-13T16:20:00', title: 'Returns batch RB-77 inspected' },
    { actor: 'Ana Ribeiro', time: '2026-09-13T15:05:00', title: 'Replenishment task completed' },
    { actor: 'Marcus Webb', time: '2026-09-13T13:30:00', title: 'Dock 4 door repaired' },
    {
      actor: 'Priya Nair',
      time: '2026-09-13T11:00:00',
      title: 'Inbound shipment IB-2210 received',
    },
  ];

  readonly shown = signal(4);
  readonly loading = signal(false);
  readonly visible = computed(() => this.events.slice(0, this.shown()));
  readonly growing = computed(() => (this.shown() < this.events.length ? 'button' : 'none'));

  loadMore() {
    this.loading.set(true);
    setTimeout(() => {
      this.shown.update((count) => Math.min(count + 3, this.events.length));
      this.loading.set(false);
    }, 800);
  }
}
