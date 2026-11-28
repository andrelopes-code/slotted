import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const FILL_RATE = [
  0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951, 0.948, 0.955, 0.958, 0.961,
];

export default function SparklineBasic() {
  return (
    <Stack gap={1}>
      <Text size="sm" tone="muted">
        Fill rate, last 12 weeks
      </Text>
      <Sparkline data={FILL_RATE} label="Fill rate" />
    </Stack>
  );
}
