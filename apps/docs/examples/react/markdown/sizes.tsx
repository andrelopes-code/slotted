import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SOURCE = `### Cycle counts

Count each aisle twice.

Compare both totals with the system.`;

export default function MarkdownSizes() {
  return (
    <Stack gap={5}>
      <Text size="sm" tone="muted">
        size md
      </Text>
      <Markdown size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        size lg, the default
      </Text>
      <Markdown size="lg" source={SOURCE} />

      <Text size="sm" tone="muted">
        size xl
      </Text>
      <Markdown size="xl" source={SOURCE} />

      <Text size="sm" tone="muted">
        flow tight
      </Text>
      <Markdown flow="tight" size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        flow normal, the default
      </Text>
      <Markdown flow="normal" size="md" source={SOURCE} />

      <Text size="sm" tone="muted">
        flow loose
      </Text>
      <Markdown flow="loose" size="md" source={SOURCE} />
    </Stack>
  );
}
