import { useState } from 'react';

import { matchRanges } from '@slotted/core/highlight';
import { Button } from '@slotted/react/button';
import { Highlight } from '@slotted/react/highlight';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CLAUSE =
  'Supplier agreement: the supplier delivers within ten days, the supplier invoices monthly, and Supplier audit rights apply.';
const TOTAL = matchRanges(CLAUSE, 'supplier').length;

export default function HighlightCurrent() {
  const [current, setCurrent] = useState(1);

  function handlePrevious() {
    setCurrent((index) => (index + TOTAL - 1) % TOTAL);
  }

  function handleNext() {
    setCurrent((index) => (index + 1) % TOTAL);
  }

  return (
    <Stack gap={4}>
      <Inline justify="between">
        <Text size="sm" tone="muted">
          {`${current + 1} of ${TOTAL}`}
        </Text>
        <Inline gap={2}>
          <Button onClick={handlePrevious} size="sm" tone="secondary" variant="outline">
            Previous
          </Button>
          <Button onClick={handleNext} size="sm" tone="secondary" variant="outline">
            Next
          </Button>
        </Inline>
      </Inline>
      <Highlight current={current} query="supplier" text={CLAUSE} />
    </Stack>
  );
}
