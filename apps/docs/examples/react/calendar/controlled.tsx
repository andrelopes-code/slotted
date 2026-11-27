import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { asDates, Calendar } from '@slotted/react/calendar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { createDateFormat, plainDate, type PlainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);
const words = createDateFormat({ locale: 'en-US' });

export default function CalendarControlled() {
  const [counts, setCounts] = useState<PlainDate[]>([
    plainDate(2026, 10, 8),
    plainDate(2026, 10, 22),
  ]);

  return (
    <Stack gap={3}>
      <Calendar
        aria-label="Cycle count days"
        onValueChange={(value) => setCounts(asDates(value))}
        selectionMode="multiple"
        today={TODAY}
        value={counts}
      />
      <Text size="sm" tone="muted">
        {counts.length === 0
          ? 'No cycle counts scheduled.'
          : `Cycle counts on ${counts.map((date) => words.describe(date)).join('; ')}.`}
      </Text>
      <Inline gap={2}>
        <Button size="sm" tone="secondary" variant="ghost" onClick={() => setCounts([])}>
          Clear all
        </Button>
      </Inline>
    </Stack>
  );
}
