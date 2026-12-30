import { useState } from 'react';

import { Mentions } from '@slotted/react/mentions';
import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const commands = [
  { id: 'assign', label: 'assign', description: 'Take this conversation' },
  { id: 'snooze', label: 'snooze', description: 'Bring it back tomorrow at 9:00' },
  { id: 'close', label: 'close', description: 'Mark it as answered' },
];

const team = [
  { id: 'user:12', label: 'Ana Lima', description: 'Accounts payable', avatar: '' },
  { id: 'user:27', label: 'Bruno Costa', description: 'Sales, South region', avatar: '' },
  { id: 'user:33', label: 'Carla Mendes', description: 'Procurement', avatar: '' },
];

const outcomes: Record<string, string> = {
  assign: 'The conversation is yours.',
  snooze: 'The conversation comes back tomorrow at 9:00.',
  close: 'The conversation is marked as answered.',
};

export default function MentionsCommands() {
  const [value, setValue] = useState('');
  const [outcome, setOutcome] = useState('No command ran yet.');

  return (
    <Stack gap={3}>
      <PromptComposer value={value} onValueChange={setValue}>
        <Mentions
          sources={[
            {
              trigger: '/',
              at: 'start',
              items: commands,
              onSelect: (item, request) => {
                request.cancel();
                setValue('');
                setOutcome(outcomes[item.id] ?? '');
              },
            },
            { trigger: '@', items: team },
          ]}
        >
          <PromptComposerInput aria-label="Reply" placeholder="Reply, or type / for a command" />
        </Mentions>
        <PromptComposerFooter>
          <PromptComposerSubmit />
        </PromptComposerFooter>
      </PromptComposer>

      <Text role="status" size="sm" tone="muted">
        {outcome}
      </Text>
    </Stack>
  );
}
