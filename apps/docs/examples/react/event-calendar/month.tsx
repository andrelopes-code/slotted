import {
  EventCalendar,
  type CalendarEvent,
  type EventCalendarCalendar,
} from '@slotted/react/event-calendar';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (month: number, day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, month, day), { hour, minute, second: 0 });

const CALENDARS: EventCalendarCalendar[] = [
  { key: 'receiving', label: 'Receiving', color: 1 },
  { key: 'shipping', label: 'Shipping', color: 2 },
  { key: 'finance', label: 'Finance', color: 3 },
];

const EVENTS: CalendarEvent[] = [
  {
    id: 'ocean-freight',
    title: 'Ocean freight arrival',
    calendar: 'receiving',
    start: plainDate(2026, 10, 6),
    end: plainDate(2026, 10, 8),
  },
  {
    id: 'dock-1',
    title: 'Inbound, dock 1',
    calendar: 'receiving',
    start: at(10, 20, 8),
    end: at(10, 20, 9),
  },
  {
    id: 'dock-2',
    title: 'Inbound, dock 2',
    calendar: 'receiving',
    start: at(10, 20, 9),
    end: at(10, 20, 10),
  },
  {
    id: 'returns',
    title: 'Returns triage',
    calendar: 'shipping',
    start: at(10, 20, 11),
    end: at(10, 20, 12),
  },
  {
    id: 'payroll',
    title: 'Payroll cut-off',
    calendar: 'finance',
    start: at(10, 20, 15),
    end: at(10, 20, 16),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    calendar: 'shipping',
    start: at(10, 14, 15),
    end: at(10, 14, 16),
  },
];

export default function EventCalendarMonthExample() {
  return (
    <EventCalendar
      defaultDate={DATE}
      calendars={CALENDARS}
      events={EVENTS}
      firstDayOfWeek={1}
      fixedWeeks
      maxEvents={2}
      now={NOW}
      timeZone={ZONE}
      weekNumbers
    />
  );
}
