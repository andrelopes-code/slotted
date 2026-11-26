import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarDisabled() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Closed period" variant="outline">
        <Button disabled variant="outline">
          Edit
        </Button>
        <ToolbarSeparator />
        <Button disabled tone="danger">
          Delete
        </Button>
      </Toolbar>
      <Toolbar aria-label="Invoice actions" variant="outline">
        <Button variant="outline">Send</Button>
        <Button disabled focusableWhenDisabled variant="outline">
          Void
        </Button>
        <Button variant="outline">Print</Button>
      </Toolbar>
    </Stack>
  );
}
