import { Calendar } from '@slotted/react/calendar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate, toISODate, type PlainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);
const LAST_INCLUDED_DAY = '2026-10-18';

const isOverLimit = (date: PlainDate) => toISODate(date) > LAST_INCLUDED_DAY;

export default function CalendarRange() {
  return (
    <Stack gap={3}>
      <Calendar
        aria-label="Pallet storage period"
        defaultValue={{ start: plainDate(2026, 10, 12), end: plainDate(2026, 10, 21) }}
        isDateOver={isOverLimit}
        selectionMode="range"
        today={TODAY}
      />
      <Text size="sm" tone="muted">
        The storage contract covers 7 days. Days after October 18 are over the limit.
      </Text>
    </Stack>
  );
}
