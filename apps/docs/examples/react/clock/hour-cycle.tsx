import { Clock } from '@slotted/react/clock';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

const DEPARTURE = plainTime(18, 45);

export default function ClockHourCycle() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Depot in Memphis, 12-hour cycle
        </Text>
        <Clock aria-label="Departure, 12-hour cycle" defaultValue={DEPARTURE} hourCycle={12} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Depot in Rotterdam, 24-hour cycle
        </Text>
        <Clock aria-label="Departure, 24-hour cycle" defaultValue={DEPARTURE} hourCycle={24} />
      </Stack>
    </Stack>
  );
}
