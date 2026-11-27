import { Highlight } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ROWS = [
  { text: 'Montréal Café Ltd.', query: 'cafe' },
  { text: 'Résumé Services', query: 'RESUME' },
  { text: 'Straße 12 Warehouse', query: 'strasse' },
  { text: 'C++ Consulting a.b', query: 'c++' },
  { text: 'Northwind Freight', query: '   ' },
];

export default function HighlightQuery() {
  return (
    <Stack gap={3}>
      {ROWS.map((row) => (
        <Inline justify="between" key={row.text}>
          <Highlight query={row.query} text={row.text} />
          <Text size="sm" tone="muted">
            {row.query.trim() === '' ? 'blank' : row.query}
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
