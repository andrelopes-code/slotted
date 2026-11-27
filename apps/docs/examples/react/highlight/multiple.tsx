import { Highlight } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ROWS = [
  { text: 'Banana Brazil Foods', query: ['an', 'na'] },
  { text: 'Invoice no. 2026-0441', query: ['invoice', '0441'] },
];

export default function HighlightMultiple() {
  return (
    <Stack gap={3}>
      {ROWS.map((row) => (
        <Inline justify="between" key={row.text}>
          <Highlight query={row.query} text={row.text} />
          <Text size="sm" tone="muted">
            {row.query.join(' + ')}
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
