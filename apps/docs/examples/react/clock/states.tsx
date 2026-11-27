import { Clock } from '@slotted/react/clock';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainTime } from '@slotted/core/date';

const PICKUP = plainTime(14, 30);

export default function ClockStates() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Read only, set by the carrier contract
        </Text>
        <Clock aria-label="Contract pickup" defaultValue={PICKUP} readOnly />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Disabled, the order has shipped
        </Text>
        <Clock aria-label="Shipped pickup" defaultValue={PICKUP} disabled />
      </Stack>
    </Stack>
  );
}
