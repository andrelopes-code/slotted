import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { MenuItem } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarItem, ToolbarOverflow, ToolbarSeparator } from '@slotted/react/toolbar';
import { Text } from '@slotted/react/typography';

export default function ToolbarOverflowMenu() {
  const [hidden, setHidden] = useState(0);

  return (
    <Stack gap={3}>
      <Toolbar
        aria-label="Purchase order PO-4521"
        onOverflowChange={setHidden}
        overflow="menu"
        variant="outline"
      >
        <ToolbarItem>
          <Button start={<Glyph name="check" />} tone="accent" variant="solid">
            Approve
          </Button>
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem counterpart={<MenuItem>Print</MenuItem>}>
          <Button start={<Glyph name="file-text" />}>Print</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Duplicate</MenuItem>}>
          <Button start={<Glyph name="copy" />}>Duplicate</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Download</MenuItem>}>
          <Button start={<Glyph name="download" />}>Download</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Archive</MenuItem>}>
          <Button start={<Glyph name="file-archive" />}>Archive</Button>
        </ToolbarItem>
        <ToolbarOverflow />
      </Toolbar>
      <Text size="sm" tone="muted">
        Units in the menu: {hidden}
      </Text>
    </Stack>
  );
}
