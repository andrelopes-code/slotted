import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const template = 'Order 48213 is delayed. Please confirm the new delivery date.';

export default function PromptComposerControlledExample() {
  const [value, setValue] = useState('');
  const [reason, setReason] = useState('none');

  return (
    <Stack gap={3}>
      <PromptComposer
        value={value}
        onValueChange={(next, request) => {
          setValue(next);
          setReason(request.reason);
        }}
      >
        <PromptComposerInput aria-label="Message" placeholder="Write to the customer" />
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Inline gap={3}>
        <Button onClick={() => setValue(template)} size="sm" variant="outline">
          Insert template
        </Button>
        <Text role="status" size="sm" tone="muted">
          {`${value.length} characters. Last change: ${reason}.`}
        </Text>
      </Inline>
    </Stack>
  );
}
