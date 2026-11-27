import { Calendar } from '@slotted/react/calendar';
import { dayOfWeek, plainDate, toISODate, type PlainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

/** Columbus Day, 2026. */
const HOLIDAYS = new Set(['2026-10-12']);

const isClosed = (date: PlainDate) =>
  dayOfWeek(date) === 0 || dayOfWeek(date) === 6 || HOLIDAYS.has(toISODate(date));

export default function CalendarBounds() {
  return (
    <Calendar
      aria-label="Pickup date"
      defaultValue={plainDate(2026, 10, 15)}
      isDateUnavailable={isClosed}
      max={plainDate(2026, 10, 30)}
      min={plainDate(2026, 10, 5)}
      today={TODAY}
    />
  );
}
