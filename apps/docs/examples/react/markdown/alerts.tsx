import { Markdown } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ALERTS = `> [!NOTE]
> Pickups are scheduled in the order the requests arrive.

> [!TIP]
> Book before 14:00 to ship the same day.

> [!IMPORTANT]
> Orders above $10,000 need a second approver.

> [!WARNING]
> A pickup during a cycle count waits for the count to finish.

> [!CAUTION]
> Canceling a booking releases the reserved dock door.`;

const QUOTE = `> [!NOTE]
> Pickups are scheduled in the order the requests arrive.`;

export default function MarkdownAlerts() {
  return (
    <Stack gap={5}>
      <Markdown size="md" source={ALERTS} />

      <Text size="sm" tone="muted">
        alerts off
      </Text>
      <Markdown alerts={false} size="md" source={QUOTE} />
    </Stack>
  );
}
