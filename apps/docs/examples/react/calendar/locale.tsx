import { Calendar } from '@slotted/react/calendar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarLocale() {
  return (
    <Inline gap={6}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Hamburg warehouse, de-DE
        </Text>
        <Calendar aria-label="Hamburg inbound date" locale="de-DE" today={TODAY} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          São Paulo warehouse, pt-BR, week from Monday
        </Text>
        <Calendar
          aria-label="São Paulo inbound date"
          firstDayOfWeek={1}
          locale="pt-BR"
          today={TODAY}
        />
      </Stack>
    </Inline>
  );
}
