import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarOrientation() {
  return (
    <Inline align="start" gap={8}>
      <Toolbar aria-label="Shipment actions" variant="outline">
        <Button variant="ghost">Track</Button>
        <Button variant="ghost">Reschedule</Button>
        <ToolbarSeparator />
        <Button variant="ghost">Cancel</Button>
      </Toolbar>
      <Toolbar aria-label="Warehouse zones" orientation="vertical" variant="outline">
        <Button variant="ghost">Receiving</Button>
        <Button variant="ghost">Picking</Button>
        <ToolbarSeparator />
        <Button variant="ghost">Returns</Button>
      </Toolbar>
    </Inline>
  );
}
