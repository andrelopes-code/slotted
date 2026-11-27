import { Calendar } from '@slotted/react/calendar';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarWeekNumbers() {
  return (
    <Calendar
      aria-label="Reporting weeks"
      defaultValue={{ start: plainDate(2026, 10, 12), end: plainDate(2026, 10, 18) }}
      firstDayOfWeek={1}
      fixedWeeks
      selectionMode="range"
      today={TODAY}
      weekNumbers
    />
  );
}
