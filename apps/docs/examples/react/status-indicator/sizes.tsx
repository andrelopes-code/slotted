import { Inline } from '@slotted/react/inline';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorSizes() {
  return (
    <Inline gap={6} align="center">
      <StatusIndicator size="sm" status="success">
        Inventory synced
      </StatusIndicator>
      <StatusIndicator size="md" status="success">
        Inventory synced
      </StatusIndicator>
      <StatusIndicator size="lg" status="success">
        Inventory synced
      </StatusIndicator>
    </Inline>
  );
}
