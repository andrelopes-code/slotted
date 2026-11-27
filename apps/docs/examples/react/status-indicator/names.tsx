import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';
import { Text } from '@slotted/react/typography';

export default function StatusIndicatorNames() {
  return (
    <Stack gap={4}>
      <Inline gap={3} align="center" justify="between">
        <Text size="sm" tone="muted">
          Heard as &ldquo;Error&rdquo;
        </Text>
        <StatusIndicator mark="icon" status="danger" />
      </Inline>
      <Inline gap={3} align="center" justify="between">
        <Text size="sm" tone="muted">
          Heard as &ldquo;Payment declined&rdquo;
        </Text>
        <StatusIndicator label="Payment declined" mark="icon" status="danger" />
      </Inline>
      <Inline gap={3} align="center" justify="between">
        <Text size="sm" tone="muted">
          Heard as &ldquo;Needs attention&rdquo;
        </Text>
        <StatusIndicator mark="icon" messages={{ danger: 'Needs attention' }} status="danger" />
      </Inline>
      <Inline gap={3} align="center" justify="between">
        <Text size="sm" tone="muted">
          Heard as &ldquo;Refund SO-20418 failed&rdquo;
        </Text>
        <StatusIndicator mark="icon" status="danger">
          Refund SO-20418 failed
        </StatusIndicator>
      </Inline>
    </Stack>
  );
}
