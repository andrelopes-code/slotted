import { Component } from '@angular/core';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTimeline,
  SlTimelineItem,
  SlTimelineList,
  SlTimelineOpposite,
  SlTimelineTime,
} from '@slotted/angular/timeline';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-timeline-placement',
  imports: [
    SlStack,
    SlText,
    SlTimeline,
    SlTimelineItem,
    SlTimelineList,
    SlTimelineOpposite,
    SlTimelineTime,
  ],
  template: `
    <div slStack [gap]="6">
      @for (placement of placements; track placement) {
        <div slStack [gap]="2">
          <p slText weight="semibold">{{ placement }}</p>
          <div slTimeline label="Transfer TR-2207" [placement]="placement">
            <ol slTimelineList>
              @for (stop of stops; track stop.time) {
                <li slTimelineItem [title]="stop.title">
                  <div slTimelineOpposite><time slTimelineTime [value]="stop.time"></time></div>
                </li>
              }
            </ol>
          </div>
        </div>
      }
    </div>
  `,
})
export class TimelinePlacementExample {
  readonly placements = ['end', 'start', 'alternate'] as const;

  readonly stops = [
    { time: '2026-09-14T08:10:00', title: 'Picked at aisle 14' },
    { time: '2026-09-14T09:40:00', title: 'Packed on dock 3' },
    { time: '2026-09-14T11:15:00', title: 'Loaded on the Reno route' },
  ];
}
