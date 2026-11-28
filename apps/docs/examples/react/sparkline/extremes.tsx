import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const REQUESTS_PER_MINUTE = Array.from(
  { length: 400 },
  (_, index) => Math.round(120 + 40 * Math.sin(index / 12)) + (index % 9) * 3,
);
const NET_STOCK = [-12, 8, 15, -6, -20, 4, 18, 26, -9, 11, 22, 14];
const ORDERS = [42, 48, 45, 53, 61, 58, 66, 72, 69, 77, 84, 91];

export default function SparklineExtremes() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          400 points
        </Text>
        <Sparkline data={REQUESTS_PER_MINUTE} label="Requests per minute" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Values below zero
        </Text>
        <Sparkline data={NET_STOCK} label="Net stock change" type="bar" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Right to left
        </Text>
        <div dir="rtl">
          <Sparkline data={ORDERS} label="Orders per week" />
        </div>
      </Stack>
    </Stack>
  );
}
