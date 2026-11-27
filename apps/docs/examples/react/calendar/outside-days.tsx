import { Calendar } from '@slotted/react/calendar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarOutsideDays() {
  return (
    <Inline gap={6}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          shown
        </Text>
        <Calendar
          aria-label="Dispatch date, outside days shown"
          outsideDays="shown"
          today={TODAY}
        />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          selectable
        </Text>
        <Calendar
          aria-label="Dispatch date, outside days selectable"
          outsideDays="selectable"
          today={TODAY}
        />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          hidden
        </Text>
        <Calendar
          aria-label="Dispatch date, outside days hidden"
          outsideDays="hidden"
          today={TODAY}
        />
      </Stack>
    </Inline>
  );
}
