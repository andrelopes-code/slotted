import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarDisabled() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Closed period, March 2026" variant="outline">
        <IconButton aria-label="Edit entries" disabled>
          <Glyph name="pencil" />
        </IconButton>
        <ToolbarSeparator />
        <IconButton aria-label="Delete entries" disabled tone="danger">
          <Glyph name="trash" />
        </IconButton>
      </Toolbar>
      <Toolbar aria-label="Invoice INV-2041" variant="outline">
        <Button start={<Glyph name="external" />}>Send</Button>
        <Button disabled focusableWhenDisabled start={<Glyph name="circle-x" />}>
          Void
        </Button>
        <Button start={<Glyph name="file-text" />}>Print</Button>
      </Toolbar>
    </Stack>
  );
}
