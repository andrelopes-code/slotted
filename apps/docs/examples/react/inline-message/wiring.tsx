import { useId } from 'react';

import { Button } from '@slotted/react/button';
import { InlineMessage } from '@slotted/react/inline-message';
import { Stack } from '@slotted/react/stack';

export default function InlineMessageWiring() {
  const messageId = useId();

  return (
    <Stack align="start" gap={3}>
      <Button aria-describedby={messageId}>Publish catalog</Button>
      <InlineMessage id={messageId} tone="warning">
        3 products have no price and stay hidden.
      </InlineMessage>
    </Stack>
  );
}
