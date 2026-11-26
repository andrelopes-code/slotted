import { useState } from 'react';
import { RatingSummary } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const COUNTS = [9, 18, 47, 158, 1052];

export default function RatingSummaryExample() {
  const [levels, setLevels] = useState<readonly number[]>([5]);

  const shown =
    levels.length === 0 ? 'Showing all reviews.' : `Showing ${levels.join(', ')} star reviews.`;

  return (
    <Stack gap={4}>
      <RatingSummary
        aria-label="Trail boots ratings"
        counts={COUNTS}
        filterable
        onSelectedLevelsChange={setLevels}
        selectedLevels={levels}
      />
      <Text size="sm" tone="muted">
        {shown}
      </Text>
    </Stack>
  );
}
