import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarVariant() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Shipment SHP-3318, plain" variant="plain">
        <Button start={<Glyph name="file-text" />}>Packing slip</Button>
        <Button start={<Glyph name="download" />}>Label</Button>
        <IconButton aria-label="Copy tracking number">
          <Glyph name="copy" />
        </IconButton>
      </Toolbar>
      <Toolbar aria-label="Shipment SHP-3318, framed" variant="outline">
        <Button start={<Glyph name="file-text" />}>Packing slip</Button>
        <Button start={<Glyph name="download" />}>Label</Button>
        <IconButton aria-label="Copy tracking number">
          <Glyph name="copy" />
        </IconButton>
      </Toolbar>
    </Stack>
  );
}
