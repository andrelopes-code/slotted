import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function MeterBasic() {
  return (
    <Stack gap={2}>
      <Text>Reno warehouse capacity</Text>
      <Meter aria-label="Reno warehouse capacity" max={2400} value={1632} />
      <Text size="sm" tone="muted">
        1,632 of 2,400 pallet positions in use.
      </Text>
    </Stack>
  );
}
