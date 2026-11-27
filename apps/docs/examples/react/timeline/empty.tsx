import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { Timeline } from '@slotted/react/timeline';
import { Text } from '@slotted/react/typography';

export default function TimelineEmpty() {
  return (
    <Stack gap={6}>
      <Stack gap={2}>
        <Text weight="semibold">Default message</Text>
        <Timeline label="Supplier activity" />
      </Stack>

      <Stack gap={2}>
        <Text weight="semibold">Custom content</Text>
        <Timeline
          empty={
            <ResultState>
              <ResultStateContent>
                <ResultStateTitle>No activity this week</ResultStateTitle>
                <ResultStateDescription>
                  Orders, receipts and invoices for Delmar Supply appear here.
                </ResultStateDescription>
              </ResultStateContent>
            </ResultState>
          }
          label="Supplier activity"
        />
      </Stack>
    </Stack>
  );
}
