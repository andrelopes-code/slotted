import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const READINGS = [
  { tone: 'accent', label: 'Orders picked', value: 74 },
  { tone: 'secondary', label: 'Returns processed', value: 52 },
  { tone: 'neutral', label: 'Draft invoices reviewed', value: 38 },
  { tone: 'info', label: 'Inbound containers unloaded', value: 61 },
  { tone: 'success', label: 'Carrier on-time rate', value: 94 },
  { tone: 'warning', label: 'Quarterly budget used', value: 82 },
  { tone: 'danger', label: 'Backorder limit reached', value: 97 },
] as const;

export default function MeterTones() {
  return (
    <Stack gap={4}>
      {READINGS.map(({ label, tone, value }) => (
        <Stack gap={1} key={tone}>
          <Text size="sm">
            {label}, {tone}
          </Text>
          <Meter aria-label={label} tone={tone} value={value} />
        </Stack>
      ))}
    </Stack>
  );
}
