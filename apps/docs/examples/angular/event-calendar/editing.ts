import { Component, signal } from '@angular/core';
import {
  SlEventCalendar,
  type CalendarEvent,
  type EventCalendarEventChange,
} from '@slotted/angular/event-calendar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import { dayOfWeek, isPlainDateTime, plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 10, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  { id: 'cycle-count', title: 'Cycle count, aisle 12', start: at(14, 9), end: at(14, 11) },
  { id: 'carrier-pickup', title: 'Carrier pickup', start: at(14, 15), end: at(14, 16) },
  { id: 'dock-inspection', title: 'Dock 3 inspection', start: at(15, 10), end: at(15, 12) },
];

@Component({
  selector: 'app-event-calendar-editing',
  imports: [SlEventCalendar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slEventCalendar
        [defaultDate]="date"
        [canDrop]="allowsWeekday"
        defaultView="week"
        editable
        [events]="events()"
        [now]="now"
        (eventChangeRequest)="move($event.value)"
        [timeZone]="zone"
      ></div>
      <p slText size="sm" tone="muted">{{ note() }}</p>
    </div>
  `,
})
export class EventCalendarEditingExample {
  protected readonly date = DATE;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly allowsWeekday = allowsWeekday;
  protected readonly events = signal(EVENTS);
  protected readonly note = signal('Drag an event, or press Alt with an arrow on a focused one.');

  protected move(change: EventCalendarEventChange): void {
    this.events.update((held) =>
      held.map((event) =>
        event.id === change.event.id ? { ...event, start: change.start, end: change.end } : event,
      ),
    );
    this.note.set(`${change.event.title}: ${change.kind === 'move' ? 'moved' : 'resized'}.`);
  }
}

function allowsWeekday(change: EventCalendarEventChange): boolean {
  const date = isPlainDateTime(change.start) ? change.start.date : change.start;
  return dayOfWeek(date) % 6 !== 0;
}
