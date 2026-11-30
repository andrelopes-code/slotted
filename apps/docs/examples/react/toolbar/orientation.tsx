import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';
import { Text } from '@slotted/react/typography';

export default function ToolbarOrientation() {
  return (
    <Inline align="start" gap={8}>
      <Toolbar aria-label="Invoice INV-2041" variant="outline">
        <IconButton aria-label="Previous page">
          <Glyph name="chevron-left" />
        </IconButton>
        <Text size="sm" tone="muted">
          Page 2 of 3
        </Text>
        <IconButton aria-label="Next page">
          <Glyph name="chevron-right" />
        </IconButton>
        <ToolbarSeparator />
        <IconButton aria-label="Download invoice">
          <Glyph name="download" />
        </IconButton>
      </Toolbar>
      <Toolbar aria-label="Warehouse map" orientation="vertical" variant="outline">
        <IconButton aria-label="Zoom in">
          <Glyph name="plus" />
        </IconButton>
        <IconButton aria-label="Zoom out">
          <Glyph name="minus" />
        </IconButton>
        <ToolbarSeparator />
        <IconButton aria-label="Fit to screen">
          <Glyph name="maximize" />
        </IconButton>
      </Toolbar>
    </Inline>
  );
}
