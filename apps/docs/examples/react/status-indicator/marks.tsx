import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';
import { Text } from '@slotted/react/typography';

export default function StatusIndicatorMarks() {
  return (
    <Inline gap={8} align="start">
      <Stack gap={3}>
        <Text size="sm" tone="muted">
          Dot
        </Text>
        <StatusIndicator status="neutral">Draft</StatusIndicator>
        <StatusIndicator status="info">In transit</StatusIndicator>
        <StatusIndicator status="success">Paid</StatusIndicator>
        <StatusIndicator status="warning">Backordered</StatusIndicator>
        <StatusIndicator status="danger">Declined</StatusIndicator>
        <StatusIndicator status="unknown">Not counted</StatusIndicator>
      </Stack>
      <Stack gap={3}>
        <Text size="sm" tone="muted">
          Icon
        </Text>
        <StatusIndicator mark="icon" status="neutral">
          Draft
        </StatusIndicator>
        <StatusIndicator mark="icon" status="info">
          In transit
        </StatusIndicator>
        <StatusIndicator mark="icon" status="success">
          Paid
        </StatusIndicator>
        <StatusIndicator mark="icon" status="warning">
          Backordered
        </StatusIndicator>
        <StatusIndicator mark="icon" status="danger">
          Declined
        </StatusIndicator>
        <StatusIndicator mark="icon" status="unknown">
          Not counted
        </StatusIndicator>
      </Stack>
    </Inline>
  );
}
