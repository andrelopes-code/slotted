import { Inline } from '@slotted/react/inline';
import { Rating } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function RatingSizes() {
  return (
    <Stack gap={4}>
      <Inline align="center" gap={3}>
        <Rating aria-label="Order accuracy, small" defaultValue={2} size="sm" />
        <Text size="sm" tone="muted">
          sm
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <Rating aria-label="Order accuracy, medium" defaultValue={3} size="md" />
        <Text size="sm" tone="muted">
          md
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <Rating aria-label="Order accuracy, large" defaultValue={4} size="lg" />
        <Text size="sm" tone="muted">
          lg
        </Text>
      </Inline>
    </Stack>
  );
}
