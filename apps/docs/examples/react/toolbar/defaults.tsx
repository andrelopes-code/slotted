import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarDefaultsProvider } from '@slotted/react/toolbar';

export default function ToolbarDefaults() {
  return (
    <ToolbarDefaultsProvider size="sm" variant="outline">
      <Stack gap={4}>
        <Toolbar aria-label="Inventory actions">
          <Button start={<Glyph name="plus" />}>Count</Button>
          <Button start={<Glyph name="pencil" />}>Adjust</Button>
          <IconButton aria-label="Download stock sheet">
            <Glyph name="download" />
          </IconButton>
        </Toolbar>
        <Toolbar aria-label="Inventory actions, frameless" size="lg" variant="plain">
          <Button start={<Glyph name="plus" />}>Count</Button>
          <Button start={<Glyph name="pencil" />}>Adjust</Button>
          <IconButton aria-label="Download stock sheet">
            <Glyph name="download" />
          </IconButton>
        </Toolbar>
      </Stack>
    </ToolbarDefaultsProvider>
  );
}
