import { Alert, AlertContent, AlertDescription } from '@slotted/react/alert';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyTone() {
  return (
    <Stack gap={2}>
      <Text tone="inherit">Draft purchase order</Text>
      <Text tone="default">Purchase order PO-3317</Text>
      <Text tone="muted">Awaiting supplier</Text>
      <Text tone="accent">Priority shipment</Text>
      <Text tone="info">Carrier notified</Text>
      <Text tone="success">Delivered on time</Text>
      <Text tone="warning">Delayed at customs</Text>
      <Text tone="danger">Payment failed</Text>
      <Alert tone="accent" variant="solid">
        <AlertContent>
          <AlertDescription>
            <Text tone="inverse">Restock window opens Monday.</Text>
          </AlertDescription>
        </AlertContent>
      </Alert>
    </Stack>
  );
}
