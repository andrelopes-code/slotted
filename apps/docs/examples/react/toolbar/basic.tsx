import { Button, IconButton } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { TextField } from '@slotted/react/text-field';
import { Toolbar, ToolbarSeparator, ToolbarSpacer } from '@slotted/react/toolbar';

export default function ToolbarBasic() {
  return (
    <Toolbar aria-label="Orders">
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
      <Button start={<Glyph name="funnel" />}>Filter</Button>
      <ToolbarSpacer />
      <IconButton aria-label="Refresh orders">
        <Glyph name="rotate-ccw" />
      </IconButton>
      <IconButton aria-label="Export orders">
        <Glyph name="download" />
      </IconButton>
      <ToolbarSeparator />
      <Button start={<Glyph name="plus" />} tone="accent" variant="solid">
        New order
      </Button>
    </Toolbar>
  );
}
