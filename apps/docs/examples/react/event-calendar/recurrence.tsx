import { EventCalendar, type CalendarEvent } from '@slotted/react/event-calendar';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (month: number, day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, month, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  {
    id: 'standup',
    title: 'Dock standup',
    start: at(10, 5, 8, 30),
    end: at(10, 5, 8, 45),
    recurrence: 'FREQ=WEEKLY;BYDAY=MO,TU,WE,TH,FR',
    exceptions: [plainDate(2026, 10, 15)],
  },
  {
    id: 'planning',
    title: 'Planning review',
    start: at(9, 28, 14),
    end: at(9, 28, 15),
    recurrence: 'FREQ=WEEKLY;INTERVAL=2;BYDAY=MO',
  },
  {
    id: 'planning-moved',
    title: 'Planning review (moved)',
    start: at(10, 13, 16),
    end: at(10, 13, 17),
    recurrenceOf: 'planning',
    occurrence: plainDate(2026, 10, 12),
  },
];

export default function EventCalendarRecurrenceExample() {
  return (
    <EventCalendar
      defaultDate={DATE}
      defaultView="week"
      events={EVENTS}
      now={NOW}
      timeZone={ZONE}
      weekends="hidden"
    />
  );
}
