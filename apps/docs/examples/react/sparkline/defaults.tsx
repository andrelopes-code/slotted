import { Sparkline, SparklineDefaultsProvider } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ORDERS = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];

export default function SparklineDefaultsExample() {
  return (
    <SparklineDefaultsProvider area curve="monotone" marker={false}>
      <Stack gap={4}>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            Takes the defaults
          </Text>
          <Sparkline data={ORDERS} label="Orders per week" />
        </Stack>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            States curve, a straight line
          </Text>
          <Sparkline curve="linear" data={ORDERS} label="Orders per week" />
        </Stack>
        <Stack gap={1}>
          <Text size="sm" tone="muted">
            States marker, the disc back
          </Text>
          <Sparkline data={ORDERS} label="Orders per week" marker />
        </Stack>
      </Stack>
    </SparklineDefaultsProvider>
  );
}
