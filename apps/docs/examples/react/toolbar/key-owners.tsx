import { ToggleButton } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { TextField } from '@slotted/react/text-field';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarKeyOwners() {
  return (
    <Toolbar aria-label="Order filters" variant="outline">
      <TextField
        aria-label="Search orders"
        placeholder="Search orders"
        start={
          <Icon>
            <Glyph name="search" />
          </Icon>
        }
        type="search"
      />
      <ToolbarSeparator />
      <ToggleButton defaultPressed>Open</ToggleButton>
      <ToggleButton>Backordered</ToggleButton>
    </Toolbar>
  );
}
