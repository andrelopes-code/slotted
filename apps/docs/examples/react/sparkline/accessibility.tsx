import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const FILL_RATE = [
  0.929, 0.934, 0.931, 0.938, 0.942, 0.936, 0.945, 0.951, 0.948, 0.955, 0.958, 0.961,
];
const PERCENT = { maximumFractionDigits: 1, style: 'percent' } as const;

export default function SparklineAccessibility() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          formatOptions, read as Fill rate: 96.1%, up 3.2% since 92.9%
        </Text>
        <Sparkline data={FILL_RATE} formatOptions={PERCENT} label="Fill rate" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          valueFormatter, numbers written in points
        </Text>
        <Sparkline
          data={FILL_RATE}
          label="Fill rate"
          valueFormatter={(value) => `${(value * 100).toFixed(1)} pts`}
        />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          locale, numbers written with a decimal comma
        </Text>
        <Sparkline data={FILL_RATE} formatOptions={PERCENT} label="Fill rate" locale="pt-BR" />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          messages, the sentence for a rising series reworded
        </Text>
        <Sparkline
          data={FILL_RATE}
          formatOptions={PERCENT}
          label="Fill rate"
          messages={{ up: '{last}, rising {change} since {first}' }}
        />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          description, the whole name replaced
        </Text>
        <Sparkline
          data={FILL_RATE}
          description="Fill rate held above 92% for twelve weeks"
          label="Fill rate"
        />
      </Stack>
    </Stack>
  );
}
