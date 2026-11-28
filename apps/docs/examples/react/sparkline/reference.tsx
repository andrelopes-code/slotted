import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ON_TIME = [0.84, 0.86, 0.85, 0.88, 0.87, 0.89, 0.9, 0.88, 0.91, 0.9, 0.89, 0.91];

export default function SparklineReference() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Target of 95%, above the data
        </Text>
        <Sparkline area data={ON_TIME} label="On-time delivery" reference={0.95} />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Bars drawn from 0 to 100%
        </Text>
        <Sparkline data={ON_TIME} label="On-time delivery" max={1} min={0} type="bar" />
      </Stack>
    </Stack>
  );
}
