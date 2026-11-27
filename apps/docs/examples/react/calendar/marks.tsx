import { Calendar, type CalendarMark } from '@slotted/react/calendar';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

const SHIPMENTS: ReadonlyMap<string, CalendarMark> = new Map([
  ['2026-10-06', { count: 2, tone: 'success' }],
  ['2026-10-08', { count: 1, tone: 'info' }],
  ['2026-10-13', { count: 3, tone: 'warning' }],
  ['2026-10-15', { count: 1, tone: 'danger' }],
  ['2026-10-20', { count: 2, tone: 'accent' }],
  ['2026-10-22', { count: 1, tone: 'success' }],
]);

const hasNoShipment = (date: PlainDate) => !SHIPMENTS.has(toISODate(date));

export default function CalendarMarks() {
  return (
    <Calendar
      aria-label="Inbound shipments"
      isDateInert={hasNoShipment}
      marks={SHIPMENTS}
      outsideDays="hidden"
      today={TODAY}
    />
  );
}
