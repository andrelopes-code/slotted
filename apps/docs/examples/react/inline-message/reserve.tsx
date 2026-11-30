import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { InlineMessage } from '@slotted/react/inline-message';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function InlineMessageReserve() {
  return (
    <Inline align="start" gap={8}>
      <Stack align="start" gap={3}>
        <Button variant="outline">Check Rotterdam</Button>
        <InlineMessage reserve tone="warning" />
        <Text size="sm" tone="muted">
          Counted at 06:00
        </Text>
      </Stack>
      <Stack align="start" gap={3}>
        <Button variant="outline">Check Antwerp</Button>
        <InlineMessage reserve tone="warning">
          12 units, 28 short.
        </InlineMessage>
        <Text size="sm" tone="muted">
          Counted at 06:00
        </Text>
      </Stack>
    </Inline>
  );
}
