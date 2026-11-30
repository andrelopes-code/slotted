import { Button, IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarSizes() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Stock report, small" size="sm" variant="outline">
        <IconButton aria-label="Previous week">
          <Glyph name="chevron-left" />
        </IconButton>
        <IconButton aria-label="Next week">
          <Glyph name="chevron-right" />
        </IconButton>
        <ToolbarSeparator />
        <Button start={<Glyph name="download" />}>Export</Button>
      </Toolbar>
      <Toolbar aria-label="Stock report, medium" size="md" variant="outline">
        <IconButton aria-label="Previous week">
          <Glyph name="chevron-left" />
        </IconButton>
        <IconButton aria-label="Next week">
          <Glyph name="chevron-right" />
        </IconButton>
        <ToolbarSeparator />
        <Button start={<Glyph name="download" />}>Export</Button>
      </Toolbar>
      <Toolbar aria-label="Stock report, large" size="lg" variant="outline">
        <IconButton aria-label="Previous week">
          <Glyph name="chevron-left" />
        </IconButton>
        <IconButton aria-label="Next week">
          <Glyph name="chevron-right" />
        </IconButton>
        <ToolbarSeparator />
        <Button start={<Glyph name="download" />}>Export</Button>
      </Toolbar>
    </Stack>
  );
}
