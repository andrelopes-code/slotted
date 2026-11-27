import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyTextBox() {
  return (
    <Stack gap={4}>
      <Inline gap={3} align="center">
        <Text size="3xl">37</Text>
        <Text size="sm" tone="muted">
          orders late
        </Text>
      </Inline>
      <Inline gap={3} align="center">
        <Text size="3xl" textBox="both">
          37
        </Text>
        <Text size="sm" textBox="both" tone="muted">
          orders late
        </Text>
      </Inline>
      <Inline gap={3} align="center">
        <Text size="3xl" textBox={{ trim: 'both', edge: 'ex' }}>
          37
        </Text>
        <Text size="sm" textBox={{ trim: 'both', edge: 'ex' }} tone="muted">
          orders late
        </Text>
      </Inline>
    </Stack>
  );
}
