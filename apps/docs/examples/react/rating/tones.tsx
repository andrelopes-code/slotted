import { Inline } from '@slotted/react/inline';
import { RatingDisplay } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function RatingTones() {
  return (
    <Stack gap={3}>
      <Inline align="center" gap={3}>
        <RatingDisplay tone="accent" value={4.6} />
        <Text size="sm" tone="muted">
          accent
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <RatingDisplay tone="info" value={4.2} />
        <Text size="sm" tone="muted">
          info
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <RatingDisplay tone="success" value={3.8} />
        <Text size="sm" tone="muted">
          success
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <RatingDisplay tone="warning" value={3.5} />
        <Text size="sm" tone="muted">
          warning
        </Text>
      </Inline>
      <Inline align="center" gap={3}>
        <RatingDisplay tone="danger" value={2.25} />
        <Text size="sm" tone="muted">
          danger
        </Text>
      </Inline>
    </Stack>
  );
}
