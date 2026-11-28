import { EventCalendar, type CalendarEvent } from '@slotted/react/event-calendar';
import { plainDate, plainDateTime, wallClockIn } from '@slotted/core/date';

const ZONE = 'America/New_York';
const NOW = plainDateTime(plainDate(2026, 11, 1), { hour: 9, minute: 0, second: 0 });
const MIDNIGHT = { hour: 0, minute: 0, second: 0 };

const ROWS = [
  {
    id: 'night-count',
    title: 'Overnight count',
    startsAt: Date.UTC(2026, 10, 1, 5, 0),
    endsAt: Date.UTC(2026, 10, 1, 7, 0),
  },
  {
    id: 'gate-receiving',
    title: 'Gate receiving',
    startsAt: Date.UTC(2026, 10, 1, 13, 0),
    endsAt: Date.UTC(2026, 10, 1, 15, 0),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    startsAt: Date.UTC(2026, 10, 1, 17, 30),
    endsAt: Date.UTC(2026, 10, 1, 18, 30),
  },
];

const EVENTS: CalendarEvent[] = ROWS.map((row) => ({
  id: row.id,
  title: row.title,
  start: wallClockIn(row.startsAt, ZONE),
  end: wallClockIn(row.endsAt, ZONE),
}));

export default function EventCalendarTimeZoneExample() {
  return (
    <EventCalendar
      defaultDate={plainDate(2026, 11, 1)}
      defaultView="day"
      events={EVENTS}
      now={NOW}
      scrollTime={MIDNIGHT}
      timeZone={ZONE}
    />
  );
}
