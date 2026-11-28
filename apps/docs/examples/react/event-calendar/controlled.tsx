import { useState } from 'react';
import {
  EventCalendar,
  type CalendarEvent,
  type EventCalendarSelection,
  type EventCalendarView,
} from '@slotted/react/event-calendar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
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

export default function EventCalendarControlledExample() {
  const [date, setDate] = useState<PlainDate>(plainDate(2026, 10, 14));
  const [view, setView] = useState<EventCalendarView>('week');
  const [selection, setSelection] = useState<EventCalendarSelection | null>(null);

  return (
    <Stack gap={3}>
      <EventCalendar
        date={date}
        events={EVENTS}
        now={NOW}
        onDateChange={setDate}
        onSelectionChange={setSelection}
        onViewChange={setView}
        selection={selection}
        selectionMode="range"
        timeZone={ZONE}
        view={view}
      />
      <Text size="sm" tone="muted">
        {`Date ${toISODate(date)}, ${view} view.`}
      </Text>
      <Text size="sm" tone="muted">
        {describe(selection)}
      </Text>
    </Stack>
  );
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
