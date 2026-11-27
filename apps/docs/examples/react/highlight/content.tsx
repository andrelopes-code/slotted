import { Highlight } from '@slotted/react/highlight';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ROWS = [
  {
    label: 'A run that wraps',
    text: 'Consolidated annual sales report for the northern distribution region',
    query: 'annual sales report for the northern',
  },
  { label: 'Right to left', text: 'شركة النور للتجارة', query: 'النور' },
  { label: 'Decomposed accents', text: 'Crème Brulée Desserts', query: 'e' },
];

export default function HighlightContent() {
  return (
    <Stack gap={4}>
      {ROWS.map((row) => (
        <Stack gap={1} key={row.label}>
          <Text size="sm" tone="muted">
            {row.label}
          </Text>
          <Highlight query={row.query} text={row.text} />
        </Stack>
      ))}
    </Stack>
  );
}
