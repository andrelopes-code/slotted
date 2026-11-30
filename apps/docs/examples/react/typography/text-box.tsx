import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyTextBox() {
  return (
    <Stack gap={6}>
      <Stack gap={3}>
        <Text size="xs" tone="muted">
          Full line box: the two tops do not meet
        </Text>
        <Inline align="start" gap={3}>
          <Text size="3xl">37</Text>
          <Text size="sm">Orders late</Text>
        </Inline>
      </Stack>
      <Stack gap={3}>
        <Text size="xs" tone="muted">
          Trimmed to the capitals: both start at the cap height
        </Text>
        <Inline align="start" gap={3}>
          <Text size="3xl" textBox="both">
            37
          </Text>
          <Text size="sm" textBox="both">
            Orders late
          </Text>
        </Inline>
      </Stack>
      <Stack gap={3}>
        <Text size="xs" tone="muted">
          Trimmed to the lowercase: both start at the x-height
        </Text>
        <Inline align="start" gap={3}>
          <Text size="3xl" textBox={{ trim: 'both', edge: 'ex' }}>
            37
          </Text>
          <Text size="sm" textBox={{ trim: 'both', edge: 'ex' }}>
            Orders late
          </Text>
        </Inline>
      </Stack>
    </Stack>
  );
}
