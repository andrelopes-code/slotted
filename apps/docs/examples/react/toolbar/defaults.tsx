import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarDefaultsProvider } from '@slotted/react/toolbar';

export default function ToolbarDefaults() {
  return (
    <ToolbarDefaultsProvider size="sm" variant="outline">
      <Stack gap={4}>
        <Toolbar aria-label="Inventory actions">
          <Button size="sm" variant="ghost">
            Count
          </Button>
          <Button size="sm" variant="ghost">
            Adjust
          </Button>
        </Toolbar>
        <Toolbar aria-label="Inventory actions, frameless" size="lg" variant="plain">
          <Button size="lg" variant="ghost">
            Transfer
          </Button>
          <Button size="lg" variant="ghost">
            Receive
          </Button>
        </Toolbar>
      </Stack>
    </ToolbarDefaultsProvider>
  );
}
