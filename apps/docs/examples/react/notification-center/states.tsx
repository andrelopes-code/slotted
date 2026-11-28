import { NotificationCenter } from '@slotted/react/notification-center';
import type { NotificationItem } from '@slotted/react/notification-center';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const now = Date.parse('2026-09-17T10:20:00Z');

const allRead: NotificationItem[] = [
  {
    key: 'po-4471',
    title: 'Purchase order PO-4471 approved',
    time: '2026-09-17T09:55:00Z',
    read: true,
    tone: 'success',
  },
];

export default function NotificationCenterStatesExample() {
  return (
    <Stack gap={8}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          loading, nothing loaded yet
        </Text>
        <NotificationCenter items={[]} loading now={now} timeZone="UTC" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Unread view with nothing unread
        </Text>
        <NotificationCenter defaultView="unread" items={allRead} now={now} timeZone="UTC" />
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Own empty state
        </Text>
        <NotificationCenter
          empty={
            <ResultState reach="inline" status="success">
              <ResultStateContent>
                <ResultStateTitle>No alerts today</ResultStateTitle>
                <ResultStateDescription>
                  Orders, invoices and shipments are on schedule.
                </ResultStateDescription>
              </ResultStateContent>
            </ResultState>
          }
          items={[]}
          now={now}
          timeZone="UTC"
        />
      </Stack>
    </Stack>
  );
}
