import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function StatusIndicatorStatuses() {
  return (
    <Stack gap={3}>
      <StatusIndicator status="neutral">Draft purchase order</StatusIndicator>
      <StatusIndicator status="info">Shipment in transit</StatusIndicator>
      <StatusIndicator status="success">Invoice paid</StatusIndicator>
      <StatusIndicator status="warning">Delayed at customs</StatusIndicator>
      <StatusIndicator status="danger">Delivery failed</StatusIndicator>
      <StatusIndicator status="unknown">Carrier not reporting</StatusIndicator>
    </Stack>
  );
}
