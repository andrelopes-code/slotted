import { useState } from 'react';
import {
  EventCalendar,
  type CalendarEvent,
  type EventCalendarEventChange,
} from '@slotted/react/event-calendar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { dayOfWeek, isPlainDateTime, plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 10, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  { id: 'cycle-count', title: 'Cycle count, aisle 12', start: at(14, 9), end: at(14, 11) },
  { id: 'carrier-pickup', title: 'Carrier pickup', start: at(14, 15), end: at(14, 16) },
  { id: 'dock-inspection', title: 'Dock 3 inspection', start: at(15, 10), end: at(15, 12) },
];

export default function EventCalendarEditingExample() {
  const [events, setEvents] = useState(EVENTS);
  const [note, setNote] = useState('Drag an event, or press Alt with an arrow on a focused one.');

  function handleChange(change: EventCalendarEventChange) {
    setEvents((held) =>
      held.map((event) =>
        event.id === change.event.id ? { ...event, start: change.start, end: change.end } : event,
      ),
    );
    setNote(`${change.event.title}: ${change.kind === 'move' ? 'moved' : 'resized'}.`);
  }

  return (
    <Stack gap={3}>
      <EventCalendar
        defaultDate={DATE}
        canDrop={allowsWeekday}
        defaultView="week"
        editable
        events={events}
        now={NOW}
        onEventChange={handleChange}
        timeZone={ZONE}
      />
      <Text size="sm" tone="muted">
        {note}
      </Text>
    </Stack>
  );
}

function allowsWeekday(change: EventCalendarEventChange): boolean {
  const date = isPlainDateTime(change.start) ? change.start.date : change.start;
  return dayOfWeek(date) % 6 !== 0;
}
