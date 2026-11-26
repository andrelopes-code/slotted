import { useState } from 'react';

import { Button } from '@slotted/react/button';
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
          <Button tone="accent">Approve</Button>
        </ToolbarItem>
        <ToolbarSeparator />
        <ToolbarItem counterpart={<MenuItem>Print</MenuItem>}>
          <Button variant="ghost">Print</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Duplicate</MenuItem>}>
          <Button variant="ghost">Duplicate</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Export</MenuItem>}>
          <Button variant="ghost">Export</Button>
        </ToolbarItem>
        <ToolbarItem counterpart={<MenuItem>Archive</MenuItem>}>
          <Button variant="ghost">Archive</Button>
        </ToolbarItem>
        <ToolbarOverflow />
      </Toolbar>
      <Text size="sm" tone="muted">
        Units in the menu: {hidden}
      </Text>
    </Stack>
  );
}
