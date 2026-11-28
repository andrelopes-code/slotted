import { Component, computed, signal } from '@angular/core';
import {
  SlEventCalendar,
  type CalendarEvent,
  type EventCalendarSelection,
  type EventCalendarView,
} from '@slotted/angular/event-calendar';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import {
  isPlainDateTime,
  plainDate,
  plainDateTime,
  toISODate,
  toISODateTime,
  type PlainDate,
} from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 10, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  { id: 'cycle-count', title: 'Cycle count, aisle 12', start: at(14, 9), end: at(14, 11) },
  { id: 'carrier-pickup', title: 'Carrier pickup', start: at(14, 15), end: at(14, 16) },
  { id: 'vendor-review', title: 'Vendor review', start: at(21, 10), end: at(21, 11) },
];

@Component({
  selector: 'app-event-calendar-controlled',
  imports: [SlEventCalendar, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slEventCalendar
        [(date)]="date"
        [events]="events"
        [now]="now"
        [(selection)]="selection"
        selectionMode="range"
        [timeZone]="zone"
        [(view)]="view"
      ></div>
      <p slText size="sm" tone="muted">{{ position() }}</p>
      <p slText size="sm" tone="muted">{{ chosen() }}</p>
    </div>
  `,
})
export class EventCalendarControlledExample {
  protected readonly events = EVENTS;
  protected readonly now = NOW;
  protected readonly zone = ZONE;
  protected readonly date = signal<PlainDate | undefined>(plainDate(2026, 10, 14));
  protected readonly view = signal<EventCalendarView | undefined>('week');
  protected readonly selection = signal<EventCalendarSelection | null | undefined>(null);
  protected readonly position = computed(() => {
    const date = this.date();
    return date === undefined ? '' : `Date ${toISODate(date)}, ${this.view()} view.`;
  });
  protected readonly chosen = computed(() => describe(this.selection() ?? null));
}

function describe(selection: EventCalendarSelection | null): string {
  if (selection === null) return 'Nothing selected.';
  const { start, end } = selection;
  if (isPlainDateTime(start) && isPlainDateTime(end)) {
    return `Selected ${toISODateTime(start)} to ${toISODateTime(end)}.`;
  }
  if (!isPlainDateTime(start) && !isPlainDateTime(end)) {
    return `Selected ${toISODate(start)} to ${toISODate(end)}.`;
  }
  return 'Nothing selected.';
}
