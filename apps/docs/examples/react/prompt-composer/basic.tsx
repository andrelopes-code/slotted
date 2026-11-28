import { useState } from 'react';

import {
  PromptComposer,
  PromptComposerAttach,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PromptComposerBasicExample() {
  const [sent, setSent] = useState('Nothing sent yet.');

  return (
    <Stack gap={3}>
      <PromptComposer onValueSubmit={(value) => setSent(`Sent: ${value}`)}>
        <PromptComposerInput aria-label="Message" placeholder="Ask about an order" />
        <PromptComposerFooter>
          <PromptComposerAttach />
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Text role="status" size="sm" tone="muted">
        {sent}
      </Text>
    </Stack>
  );
}
