import { Calendar } from '@slotted/react/calendar';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarBasic() {
  return (
    <Calendar aria-label="Delivery date" defaultValue={plainDate(2026, 10, 20)} today={TODAY} />
  );
}
