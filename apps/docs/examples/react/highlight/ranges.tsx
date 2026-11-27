import { Highlight, type HighlightRange } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ROWS: { text: string; ranges: HighlightRange[] }[] = [
  { text: 'Contractor authorized in 2024', ranges: [[11, 21]] },
  {
    text: '🇧🇷 Brazil Cables',
    ranges: [
      [1, 2],
      [12, 40],
    ],
  },
  {
    text: 'Shipment 4471 delivered',
    ranges: [
      [23, 14],
      [9, 13],
    ],
  },
];

export default function HighlightRanges() {
  return (
    <Stack gap={3}>
      {ROWS.map((row) => (
        <Inline justify="between" key={row.text}>
          <Highlight ranges={row.ranges} text={row.text} />
          <Text size="sm" tone="muted">
            {row.ranges.map(([start, end]) => `${start}–${end}`).join(', ')}
          </Text>
        </Inline>
      ))}
    </Stack>
  );
}
