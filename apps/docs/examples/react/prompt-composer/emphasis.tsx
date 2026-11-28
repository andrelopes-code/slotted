import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const emphases = ['none', 'ring'] as const;

export default function PromptComposerEmphasisExample() {
  return (
    <Stack gap={5}>
      {emphases.map((emphasis) => (
        <Stack gap={2} key={emphasis}>
          <Text size="sm" tone="muted">
            {emphasis}
          </Text>
          <PromptComposer emphasis={emphasis}>
            <PromptComposerInput
              aria-label={`Message, ${emphasis}`}
              placeholder="Ask the assistant"
            />
            <PromptComposerFooter>
              <PromptComposerSubmit />
            </PromptComposerFooter>
          </PromptComposer>
        </Stack>
      ))}
    </Stack>
  );
}
