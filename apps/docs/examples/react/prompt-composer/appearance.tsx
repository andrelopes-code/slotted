import {
  PromptComposer,
  PromptComposerFooter,
  PromptComposerInput,
  PromptComposerSubmit,
} from '@slotted/react/prompt-composer';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const looks = [
  { size: 'sm', variant: 'raised' },
  { size: 'md', variant: 'outline' },
  { size: 'lg', variant: 'subtle' },
] as const;

export default function PromptComposerAppearanceExample() {
  return (
    <Stack gap={5}>
      {looks.map(({ size, variant }) => (
        <Stack gap={2} key={size}>
          <Text size="sm" tone="muted">
            {`${size}, ${variant}`}
          </Text>
          <PromptComposer defaultValue="Where is order 48213?" size={size} variant={variant}>
            <PromptComposerInput aria-label={`Message, ${size}`} />
            <PromptComposerFooter>
              <PromptComposerSubmit />
            </PromptComposerFooter>
          </PromptComposer>
        </Stack>
      ))}
    </Stack>
  );
}
