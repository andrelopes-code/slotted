import { EventCalendar, type CalendarEvent } from '@slotted/react/event-calendar';
import { dayOfWeek, plainDate, plainDateTime, type PlainDate } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (month: number, day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, month, day), { hour, minute, second: 0 });

const ON_CALL = ['Dara', 'Priya', 'Marcus', 'Inés', 'Tomás', 'Chen', 'Noor'];

const EVENTS: CalendarEvent[] = [
  { id: 'cycle-count', title: 'Cycle count, aisle 12', start: at(10, 14, 9), end: at(10, 14, 11) },
  { id: 'carrier-pickup', title: 'Carrier pickup', start: at(10, 14, 15), end: at(10, 14, 16) },
  {
    id: 'month-end-close',
    title: 'Month-end close',
    start: plainDate(2026, 10, 30),
    end: plainDate(2026, 10, 30),
  },
];

function onCall(date: PlainDate): string {
  return ON_CALL[dayOfWeek(date)] ?? '';
}

export default function EventCalendarDayContentExample() {
  return (
    <EventCalendar
      defaultDate={DATE}
      events={EVENTS}
      now={NOW}
      renderDayContent={onCall}
      timeZone={ZONE}
    />
  );
}
