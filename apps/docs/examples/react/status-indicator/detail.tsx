import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorDetailExample() {
  return (
    <Stack gap={4}>
      <StatusIndicator detail="62% · 1,240 of 2,000 rows" pulse status="info">
        Importing orders
      </StatusIndicator>
      <StatusIndicator detail="Completed at 02:14" status="success">
        Nightly backup
      </StatusIndicator>
      <StatusIndicator detail="Last response 4 hours ago" status="danger">
        Carrier feed
      </StatusIndicator>
    </Stack>
  );
}
