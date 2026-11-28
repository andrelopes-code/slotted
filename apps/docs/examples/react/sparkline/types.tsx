import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ORDERS = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];

export default function SparklineTypes() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Line
        </Text>
        <Sparkline data={ORDERS} label="Orders per week" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Line with area
        </Text>
        <Sparkline area data={ORDERS} label="Orders per week" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Monotone curve
        </Text>
        <Sparkline area curve="monotone" data={ORDERS} label="Orders per week" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Bars
        </Text>
        <Sparkline data={ORDERS} label="Orders per week" type="bar" />
      </Stack>
    </Stack>
  );
}
