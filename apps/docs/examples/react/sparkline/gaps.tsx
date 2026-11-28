import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WEEKLY_RETURNS = [10, 12, null, null, 15, 14, 16, null, 18, 19];

export default function SparklineGaps() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Line with missing weeks
        </Text>
        <Sparkline area data={WEEKLY_RETURNS} label="Returns" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Bars with missing weeks
        </Text>
        <Sparkline data={WEEKLY_RETURNS} label="Returns" type="bar" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          One point
        </Text>
        <Sparkline data={[7]} label="Returns" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Constant series
        </Text>
        <Sparkline data={[8, 8, 8, 8, 8, 8]} label="Returns" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          No data
        </Text>
        <Sparkline data={[]} label="Returns" />
      </Stack>
    </Stack>
  );
}
