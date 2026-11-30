import { Button, ToggleButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Toolbar, ToolbarGroup, ToolbarSeparator, ToolbarSpacer } from '@slotted/react/toolbar';

export default function ToolbarGroups() {
  return (
    <Toolbar aria-label="Order lines" variant="outline">
      <ToolbarGroup aria-label="Status">
        <ToggleButton defaultPressed>Open</ToggleButton>
        <ToggleButton>Backordered</ToggleButton>
        <ToggleButton>Shipped</ToggleButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <Button start={<Glyph name="download" />}>Export</Button>
      <ToolbarSpacer />
      <Button start={<Glyph name="trash" />} tone="danger">
        Delete lines
      </Button>
    </Toolbar>
  );
}
