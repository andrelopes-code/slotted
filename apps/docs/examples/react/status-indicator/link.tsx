import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorLink() {
  return (
    <Stack gap={3}>
      <StatusIndicator render={(props) => <a href="#order-20418" {...props} />} status="danger">
        Order SO-20418 payment declined
      </StatusIndicator>
      <StatusIndicator render={(props) => <a href="#shipment-77312" {...props} />} status="info">
        Shipment 77312 in transit
      </StatusIndicator>
    </Stack>
  );
}
