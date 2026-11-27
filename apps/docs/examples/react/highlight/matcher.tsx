import { matchRanges } from '@slotted/core/highlight';
import { Highlight, type HighlightRange } from '@slotted/react/highlight';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const TEXT = 'Supplier terms cover the supplier and its suppliers, including subsuppliers.';

function boundary(text: string, at: number) {
  const around = text.slice(Math.max(0, at - 1), at + 1);

  return at === 0 || at === text.length || /\W/.test(around);
}

function wholeWords(text: string, queries: readonly string[]): HighlightRange[] {
  return matchRanges(text, queries).filter(
    ([start, end]) => boundary(text, start) && boundary(text, end),
  );
}

export default function HighlightMatcher() {
  return (
    <Stack gap={3}>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Default matcher
        </Text>
        <Highlight query="supplier" text={TEXT} />
      </Stack>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Whole words only
        </Text>
        <Highlight matcher={wholeWords} query="supplier" text={TEXT} />
      </Stack>
    </Stack>
  );
}
