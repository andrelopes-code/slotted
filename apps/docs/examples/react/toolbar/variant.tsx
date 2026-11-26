import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarVariant() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Shipment actions, plain" variant="plain">
        <Button variant="ghost">Track</Button>
        <Button variant="ghost">Reschedule</Button>
      </Toolbar>
      <Toolbar aria-label="Shipment actions, framed" variant="outline">
        <Button variant="ghost">Print label</Button>
        <Button variant="ghost">Mark delivered</Button>
      </Toolbar>
    </Stack>
  );
}
