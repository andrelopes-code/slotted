import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function MeterRange() {
  return (
    <Stack gap={5}>
      <Stack gap={1}>
        <Text>Truck 14 load</Text>
        <Meter aria-label="Truck 14 load" max={24} value={18} />
        <Text size="sm" tone="muted">
          18 of 24 pallets.
        </Text>
      </Stack>
      <Stack gap={1}>
        <Text>Cold room 3 temperature</Text>
        <Meter aria-label="Cold room 3 temperature" max={0} min={-25} value={-18} />
        <Text size="sm" tone="muted">
          -18 °C on a scale from -25 °C to 0 °C.
        </Text>
      </Stack>
      <Stack gap={1}>
        <Text>Returns bay overflow</Text>
        <Meter aria-label="Returns bay overflow" max={40} value={46} />
        <Text size="sm" tone="muted">
          46 of 40 positions. A value past the range is drawn at its end.
        </Text>
      </Stack>
    </Stack>
  );
}
