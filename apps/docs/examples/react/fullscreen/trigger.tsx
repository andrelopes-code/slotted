import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function FullscreenTriggerExample() {
  return (
    <Fullscreen>
      <Stack gap={3}>
        <Text size="sm" tone="muted">
          Ghost, steps sm, md and lg
        </Text>
        <Inline align="center" gap={3}>
          <FullscreenTrigger size="sm" />
          <FullscreenTrigger size="md" />
          <FullscreenTrigger size="lg" />
        </Inline>
        <Text size="sm" tone="muted">
          Outline, steps sm, md and lg
        </Text>
        <Inline align="center" gap={3}>
          <FullscreenTrigger size="sm" variant="outline" />
          <FullscreenTrigger size="md" variant="outline" />
          <FullscreenTrigger size="lg" variant="outline" />
        </Inline>
        <Text size="sm" tone="muted">
          Disabled
        </Text>
        <Inline align="center" gap={3}>
          <FullscreenTrigger disabled />
        </Inline>
      </Stack>
    </Fullscreen>
  );
}
