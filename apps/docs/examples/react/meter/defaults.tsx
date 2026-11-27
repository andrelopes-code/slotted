import { Meter, MeterDefaultsProvider } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function MeterDefaultsExample() {
  return (
    <MeterDefaultsProvider size="lg">
      <Stack gap={4}>
        <Stack gap={1}>
          <Text size="sm">Pick rate, lg from the provider</Text>
          <Meter aria-label="Pick rate" value={64} />
        </Stack>
        <Stack gap={1}>
          <Text size="sm">Pack rate, lg from the provider</Text>
          <Meter aria-label="Pack rate" value={81} />
        </Stack>
        <Stack gap={1}>
          <Text size="sm">Ship rate, sm stated on the meter</Text>
          <Meter aria-label="Ship rate" size="sm" value={47} />
        </Stack>
      </Stack>
    </MeterDefaultsProvider>
  );
}
