import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyNumbers() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Normal figures
        </Text>
        <Text align="end" numeric="normal">
          $1,111.11
        </Text>
        <Text align="end" numeric="normal">
          $8,080.80
        </Text>
        <Text align="end" numeric="normal">
          $12.00
        </Text>
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Tabular figures
        </Text>
        <Text align="end" numeric="tabular">
          $1,111.11
        </Text>
        <Text align="end" numeric="tabular">
          $8,080.80
        </Text>
        <Text align="end" numeric="tabular">
          $12.00
        </Text>
      </Stack>
    </Stack>
  );
}
