import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import {
  SlEventCalendar,
  SlEventCalendarContextMenu,
  SlEventCalendarDetail,
  type CalendarEvent,
} from '@slotted/angular/event-calendar';
import { SlInline } from '@slotted/angular/inline';
import { SlMenuItem, SlMenuSeparator } from '@slotted/angular/menu';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 10, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  {
    id: 'cycle-count',
    title: 'Cycle count, aisle 12',
    location: 'Warehouse A',
    start: at(14, 9),
    end: at(14, 11),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    location: 'Dock 4',
    start: at(14, 15),
    end: at(14, 16),
  },
  {
    id: 'dock-inspection',
    title: 'Dock 3 inspection',
    location: 'Dock 3',
    start: at(15, 10),
    end: at(15, 12),
  },
];

@Component({
  selector: 'app-event-calendar-detail',
  imports: [
    SlButton,
    SlEventCalendar,
    SlEventCalendarContextMenu,
    SlEventCalendarDetail,
    SlHeading,
    SlInline,
    SlMenuItem,
    SlMenuSeparator,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <div
        slEventCalendar
        [defaultDate]="date"
        defaultView="week"
        [events]="events"
        [now]="now"
        [timeZone]="zone"
      >
        <ng-template slEventCalendarContextMenu let-target>
          @if (target.kind === 'event') {
            <button
              slMenuItem
              (select)="note.set('Duplicated ' + target.occurrence.event.title + '.')"
            >
              Duplicate
            </button>
            <hr slMenuSeparator />
            <button
              slMenuItem
              tone="danger"
              (select)="note.set('Cancelled ' + target.occurrence.event.title + '.')"
            >
              Cancel event
            </button>
          } @else {
            <button slMenuItem (select)="note.set('New event.')">New event</button>
          }
        </ng-template>

        <ng-template slEventCalendarDetail let-occurrence let-close="close">
          <div slStack [gap]="2">
            <h3 slHeading size="sm">{{ occurrence.event.title }}</h3>
            <p slText size="sm" tone="muted">{{ occurrence.event.location }}</p>
            <div slInline [gap]="2">
              <button slButton size="sm" type="button" variant="outline" (click)="close()">
                Done
              </button>
            </div>
          </div>
        </ng-template>
      </div>
      <p slText size="sm" tone="muted">{{ note() }}</p>
    </div>
  `,
})
export class EventCalendarDetailExample {
  protected readonly events = EVENTS;
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly note = signal(
    'Press an event for its detail, or open the menu with a right click.',
  );
}
