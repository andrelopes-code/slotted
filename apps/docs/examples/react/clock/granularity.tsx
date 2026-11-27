import { Clock } from '@slotted/react/clock';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

const CUTOFF = plainTime(16, 30, 15);

export default function ClockGranularity() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Shift start, hour
        </Text>
        <Clock aria-label="Shift start" defaultValue={CUTOFF} granularity="hour" />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Order cutoff, minute
        </Text>
        <Clock aria-label="Order cutoff" defaultValue={CUTOFF} granularity="minute" />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Scan timestamp, second
        </Text>
        <Clock aria-label="Scan timestamp" defaultValue={CUTOFF} granularity="second" step={15} />
      </Stack>
    </Stack>
  );
}
