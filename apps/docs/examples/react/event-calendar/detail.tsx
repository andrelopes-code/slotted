import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { EventCalendar, type CalendarEvent } from '@slotted/react/event-calendar';
import { Inline } from '@slotted/react/inline';
import { MenuItem, MenuSeparator } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';
import { plainDate, plainDateTime } from '@slotted/core/date';

const NOW = plainDateTime(plainDate(2026, 10, 14), { hour: 10, minute: 15, second: 0 });
const ZONE = 'America/New_York';
const DATE = plainDate(2026, 10, 14);

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 10, day), { hour, minute, second: 0 });

const EVENTS: CalendarEvent[] = [
  {
    id: 'cycle-count',
    title: 'Cycle count, aisle 12',
    location: 'Warehouse A',
    start: at(14, 9),
    end: at(14, 11),
  },
  {
    id: 'carrier-pickup',
    title: 'Carrier pickup',
    location: 'Dock 4',
    start: at(14, 15),
    end: at(14, 16),
  },
  {
    id: 'dock-inspection',
    title: 'Dock 3 inspection',
    location: 'Dock 3',
    start: at(15, 10),
    end: at(15, 12),
  },
];

export default function EventCalendarDetailExample() {
  const [note, setNote] = useState(
    'Press an event for its detail, or open the menu with a right click.',
  );

  return (
    <Stack gap={3}>
      <EventCalendar
        defaultDate={DATE}
        defaultView="week"
        events={EVENTS}
        now={NOW}
        renderContextMenu={(target) =>
          target.kind === 'event' ? (
            <>
              <MenuItem onSelect={() => setNote(`Duplicated ${target.occurrence.event.title}.`)}>
                Duplicate
              </MenuItem>
              <MenuSeparator />
              <MenuItem
                onSelect={() => setNote(`Cancelled ${target.occurrence.event.title}.`)}
                tone="danger"
              >
                Cancel event
              </MenuItem>
            </>
          ) : (
            <MenuItem onSelect={() => setNote('New event.')}>New event</MenuItem>
          )
        }
        renderEventDetail={(occurrence, { close }) => (
          <Stack gap={2}>
            <Heading level={3} size="sm">
              {occurrence.event.title}
            </Heading>
            <Text size="sm" tone="muted">
              {occurrence.event.location}
            </Text>
            <Inline gap={2}>
              <Button onClick={close} size="sm" variant="outline">
                Done
              </Button>
            </Inline>
          </Stack>
        )}
        timeZone={ZONE}
      />
      <Text size="sm" tone="muted">
        {note}
      </Text>
    </Stack>
  );
}
