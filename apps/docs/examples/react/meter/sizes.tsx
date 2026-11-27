import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SIZES = [
  { size: 'sm', label: 'Pick accuracy, sm', value: 35 },
  { size: 'md', label: 'Dock utilization, md', value: 58 },
  { size: 'lg', label: 'Quarterly fill rate, lg', value: 72 },
] as const;

export default function MeterSizes() {
  return (
    <Stack gap={4}>
      {SIZES.map(({ label, size, value }) => (
        <Stack gap={1} key={size}>
          <Text size="sm">{label}</Text>
          <Meter aria-label={label} size={size} value={value} />
        </Stack>
      ))}
    </Stack>
  );
}
