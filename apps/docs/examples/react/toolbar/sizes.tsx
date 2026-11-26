import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarSizes() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Stock actions, sm" size="sm" variant="outline">
        <Button size="sm" variant="ghost">
          Count
        </Button>
        <Button size="sm" variant="ghost">
          Adjust
        </Button>
      </Toolbar>
      <Toolbar aria-label="Stock actions, md" size="md" variant="outline">
        <Button variant="ghost">Transfer</Button>
        <Button variant="ghost">Receive</Button>
      </Toolbar>
      <Toolbar aria-label="Stock actions, lg" size="lg" variant="outline">
        <Button size="lg" variant="ghost">
          Reorder
        </Button>
        <Button size="lg" variant="ghost">
          Write off
        </Button>
      </Toolbar>
    </Stack>
  );
}
