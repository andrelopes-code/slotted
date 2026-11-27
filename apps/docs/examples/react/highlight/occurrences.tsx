import { Highlight } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const OCCURRENCES = ['all', 'first'] as const;

export default function HighlightOccurrences() {
  return (
    <Stack gap={3}>
      {OCCURRENCES.map((occurrences) => (
        <Inline justify="between" key={occurrences}>
          <Highlight occurrences={occurrences} query="an" text="Ana Banana Santana" />
          <Text size="sm" tone="muted">
            {occurrences}
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
