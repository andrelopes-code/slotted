import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorPulse() {
  return (
    <Stack gap={3}>
      <StatusIndicator pulse status="info">
        Reindexing the product catalog
      </StatusIndicator>
      <StatusIndicator pulse status="warning">
        Stock falling at the Rotterdam hub
      </StatusIndicator>
      <StatusIndicator mark="icon" pulse status="info">
        Syncing carrier rates
      </StatusIndicator>
      <StatusIndicator status="success">Catalog indexed on Tuesday</StatusIndicator>
    </Stack>
  );
}
