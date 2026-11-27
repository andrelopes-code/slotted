import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyWrapping() {
  return (
    <Stack gap={4}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Normal
        </Text>
        <Text wrap="normal">Orders placed before 2 pm ship the same working day.</Text>
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Balance
        </Text>
        <Text wrap="balance">Orders placed before 2 pm ship the same working day.</Text>
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Pretty
        </Text>
        <Text wrap="pretty">Orders placed before 2 pm ship the same working day.</Text>
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          No wrap
        </Text>
        <Text wrap="nowrap">Orders placed before 2 pm ship the same working day.</Text>
      </Stack>
    </Stack>
  );
}
