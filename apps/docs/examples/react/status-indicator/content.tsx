import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorContent() {
  return (
    <Stack gap={4}>
      <StatusIndicator mark="icon" status="warning">
        Waiting for approval from the finance review board
      </StatusIndicator>
      <StatusIndicator status="danger">sha256:9f2b7c1de4a80b35c7f9a1e6d2408baf5c31</StatusIndicator>
      <StatusIndicator
        detail="Pickup window closed at 14:00, rebooked for Thursday 08:00 with Harbor Freight"
        mark="icon"
        status="info"
      >
        Pallet 4821 rescheduled
      </StatusIndicator>
    </Stack>
  );
}
