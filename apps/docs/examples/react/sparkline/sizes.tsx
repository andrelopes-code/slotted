import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ORDERS = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];

export default function SparklineSizes() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          sm, 20 px, for a table row
        </Text>
        <Sparkline data={ORDERS} label="Orders per week" size="sm" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          md, 32 px, for a card
        </Text>
        <Sparkline data={ORDERS} label="Orders per week" size="md" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          lg, 48 px, for a card that leads a page
        </Text>
        <Sparkline data={ORDERS} label="Orders per week" size="lg" />
      </Stack>
    </Stack>
  );
}
