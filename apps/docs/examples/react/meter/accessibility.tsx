import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WHOLE_PERCENT = { maximumFractionDigits: 0, style: 'percent' } as const;

export default function MeterAccessibility() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm">Fixed income, read as 43.8%</Text>
        <Meter aria-label="Fixed income" max={10000} value={4380} />
      </Stack>
      <Stack gap={1}>
        <Text size="sm">Used storage, read as 3 of 5 GB</Text>
        <Meter aria-label="Used storage" max={5} value={3} valueText="3 of 5 GB" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm">Fixed income in pt-BR, read with a decimal comma</Text>
        <Meter aria-label="Fixed income in pt-BR" locale="pt-BR" max={10000} value={4380} />
      </Stack>
      <Stack gap={1}>
        <Text size="sm">Equities, read as 31%</Text>
        <Meter aria-label="Equities" formatOptions={WHOLE_PERCENT} max={10000} value={3120} />
      </Stack>
    </Stack>
  );
}
