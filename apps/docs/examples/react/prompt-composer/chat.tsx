import { useEffect, useRef, useState } from 'react';

import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import type { PromptComposerStatus } from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PromptComposerChatExample() {
  const [status, setStatus] = useState<PromptComposerStatus>('ready');
  const [note, setNote] = useState('Ask a question to start.');
  const timers = useRef<number[]>([]);

  useEffect(() => clearTimers, []);

  function clearTimers() {
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current = [];
  }

  function handleSubmit(question: string) {
    setStatus('submitted');
    setNote(`Waiting for the answer to "${question}".`);
    timers.current = [
      window.setTimeout(() => setStatus('streaming'), 1200),
      window.setTimeout(() => {
        setStatus('ready');
        setNote(`Answered "${question}".`);
      }, 4200),
    ];
  }

  function handleStop() {
    clearTimers();
    setStatus('ready');
    setNote('Stopped before the answer ended.');
  }

  return (
    <Stack gap={3}>
      <PromptComposer
        status={status}
        onValueSubmit={(value) => handleSubmit(value)}
        onStop={handleStop}
      >
        <PromptComposerInput aria-label="Question" placeholder="Ask about stock levels" />
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Text role="status" size="sm" tone="muted">
        {note}
      </Text>
    </Stack>
  );
}
