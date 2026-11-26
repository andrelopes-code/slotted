import { Button, ToggleButton } from '@slotted/react/button';
import { Toolbar, ToolbarGroup, ToolbarSeparator, ToolbarSpacer } from '@slotted/react/toolbar';

export default function ToolbarGroups() {
  return (
    <Toolbar aria-label="Order lines" variant="outline">
      <ToolbarGroup aria-label="Filters">
        <ToggleButton defaultPressed variant="outline">
          Open
        </ToggleButton>
        <ToggleButton variant="outline">Backordered</ToggleButton>
      </ToolbarGroup>
      <ToolbarSeparator />
      <Button variant="ghost">Export</Button>
      <ToolbarSpacer />
      <Button tone="danger">Delete lines</Button>
    </Toolbar>
  );
}
