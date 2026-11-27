import { useState } from 'react';
import { Calendar, type CalendarView } from '@slotted/react/calendar';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { plainDate } from '@slotted/core/date';

const TODAY = plainDate(2026, 10, 14);

export default function CalendarViews() {
  const [view, setView] = useState<CalendarView>('year');

  return (
    <Stack gap={3}>
      <Calendar
        aria-label="Supplier contract start"
        defaultValue={plainDate(2023, 3, 15)}
        defaultView="year"
        onViewChange={setView}
        today={TODAY}
      />
      <Text size="sm" tone="muted">
        {`Showing the ${view} view.`}
      </Text>
    </Stack>
  );
}
