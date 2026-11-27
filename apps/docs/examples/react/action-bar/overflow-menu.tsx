import { useState } from 'react';

import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarOverflow,
  ActionBarSeparator,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { MenuItem } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ActionBarOverflowMenuExample() {
  const [hidden, setHidden] = useState(0);

  return (
    <Stack gap={3}>
      <ActionBar
        aria-label="Invoice INV-20418 actions"
        onOverflowChange={setHidden}
        variant="raised"
      >
        <ActionBarActions>
          <ActionBarAction priority="always" counterpart={<MenuItem>View history</MenuItem>}>
            <Button variant="ghost">View history</Button>
          </ActionBarAction>
          <ActionBarAction counterpart={<MenuItem>Export to CSV</MenuItem>}>
            <Button variant="ghost">Export to CSV</Button>
          </ActionBarAction>
          <ActionBarAction counterpart={<MenuItem>Print remittance</MenuItem>}>
            <Button variant="ghost">Print remittance</Button>
          </ActionBarAction>
          <ActionBarSeparator />
          <ActionBarAction counterpart={<MenuItem>Void invoice</MenuItem>}>
            <Button tone="danger" variant="ghost">
              Void invoice
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Record payment</Button>
          </ActionBarAction>
          <ActionBarOverflow label={(count) => `More invoice actions (${count})`} />
        </ActionBarActions>
      </ActionBar>
      <Text size="sm" tone="muted">
        Actions that gave way: {hidden}
      </Text>
    </Stack>
  );
}
