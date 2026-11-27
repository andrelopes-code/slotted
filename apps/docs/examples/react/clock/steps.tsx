import { Clock } from '@slotted/react/clock';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

const NOON = plainTime(12, 0);

export default function ClockSteps() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Dock door slots, every 15 minutes
        </Text>
        <Clock aria-label="Dock door slot" defaultValue={NOON} step={900} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Carrier pickups, every 5 minutes
        </Text>
        <Clock aria-label="Carrier pickup" defaultValue={NOON} step={300} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Shift handover, every minute
        </Text>
        <Clock aria-label="Shift handover" defaultValue={NOON} step={60} />
      </Stack>
    </Stack>
  );
}
