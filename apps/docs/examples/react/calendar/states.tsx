import { Calendar } from '@slotted/react/calendar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);
const VALUE = plainDate(2026, 10, 20);

export default function CalendarStates() {
  return (
    <Inline gap={6}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          readOnly, set by the carrier
        </Text>
        <Calendar aria-label="Confirmed pickup" defaultValue={VALUE} readOnly today={TODAY} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          invalid, no slot left
        </Text>
        <Calendar aria-label="Requested pickup" defaultValue={VALUE} invalid today={TODAY} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          disabled, order shipped
        </Text>
        <Calendar aria-label="Shipped pickup" defaultValue={VALUE} disabled today={TODAY} />
      </Stack>
    </Inline>
  );
}
