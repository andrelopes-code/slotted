import {
  PromptComposer,
  PromptComposerDefaultsProvider,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PromptComposerDefaultsExample() {
  return (
    <PromptComposerDefaultsProvider size="sm" submitOn="mod-enter" variant="subtle">
      <Stack gap={5}>
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            Inherits the defaults
          </Text>
          <PromptComposer>
            <PromptComposerInput aria-label="Message, inherited" />
            <PromptComposerFooter>
              <PromptComposerSubmit />
            </PromptComposerFooter>
          </PromptComposer>
        </Stack>

        <Stack gap={2}>
          <Text size="sm" tone="muted">
            States its own variant and size
          </Text>
          <PromptComposer size="md" variant="outline">
            <PromptComposerInput aria-label="Message, own" />
            <PromptComposerFooter>
              <PromptComposerSubmit />
            </PromptComposerFooter>
          </PromptComposer>
        </Stack>
      </Stack>
    </PromptComposerDefaultsProvider>
  );
}
