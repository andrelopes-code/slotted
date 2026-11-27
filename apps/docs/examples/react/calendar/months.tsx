import { Calendar } from '@slotted/react/calendar';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarMonths() {
  return (
    <Calendar
      aria-label="Seasonal staffing period"
      defaultValue={{ start: plainDate(2026, 10, 26), end: plainDate(2026, 11, 6) }}
      months={2}
      selectionMode="range"
      today={TODAY}
    />
  );
}
