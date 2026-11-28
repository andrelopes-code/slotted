import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import type { PromptComposerStatus } from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const statuses = ['ready', 'submitted', 'streaming', 'error'] as const;

export default function PromptComposerStatusExample() {
  const [status, setStatus] = useState<PromptComposerStatus>('ready');

  return (
    <Stack gap={4}>
      <PromptComposer defaultValue="Where is order 48213?" status={status}>
        <PromptComposerInput aria-label="Message" />
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Inline gap={2}>
        {statuses.map((next) => (
          <Button key={next} onClick={() => setStatus(next)} size="sm" variant="outline">
            {next}
          </Button>
        ))}
      </Inline>

      <Text role="status" size="sm" tone="muted">
        {`Status: ${status}`}
      </Text>
    </Stack>
  );
}
