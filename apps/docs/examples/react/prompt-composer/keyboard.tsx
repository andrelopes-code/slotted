import { useState } from 'react';

import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import {
  PromptComposer,
  PromptComposerAction,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PromptComposerKeyboardExample() {
  const [log, setLog] = useState('Nothing sent yet.');

  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Support reply</FieldLabel>
        <PromptComposer
          onValueSubmit={(_value, request) => setLog(`Reply sent by ${request.reason}.`)}
        >
          <PromptComposerInput placeholder="Reply to the customer" />
          <PromptComposerFooter>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
        <FieldDescription>Enter sends. Shift+Enter breaks a line.</FieldDescription>
      </Field>

      <Field>
        <FieldLabel>Internal note</FieldLabel>
        <PromptComposer
          submitOn="mod-enter"
          variant="outline"
          onValueSubmit={(_value, request) => setLog(`Note posted by ${request.reason}.`)}
        >
          <PromptComposerInput rows={3} />
          <PromptComposerFooter>
            <PromptComposerAction>Cancel</PromptComposerAction>
            <PromptComposerSubmit />
          </PromptComposerFooter>
        </PromptComposer>
        <FieldDescription>Enter breaks a line. Ctrl+Enter or Cmd+Enter posts.</FieldDescription>
      </Field>

      <Text role="status" size="sm" tone="muted">
        {log}
      </Text>
    </Stack>
  );
}
