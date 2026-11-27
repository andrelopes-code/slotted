import { useState } from 'react';

import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarSeparator,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';

export default function ActionBarBulkExample() {
  const [selected, setSelected] = useState(true);

  return (
    <Stack gap={3}>
      <Inline>
        <Button variant="outline" onClick={() => setSelected(!selected)}>
          {selected ? 'Clear selection' : 'Select 12 invoices'}
        </Button>
      </Inline>
      <ActionBar aria-label="Selected invoices actions" present={selected} variant="raised">
        <ActionBarStatus>12 invoices selected</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button variant="ghost">Export to CSV</Button>
          </ActionBarAction>
          <ActionBarSeparator />
          <ActionBarAction>
            <Button tone="danger">Void invoices</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </Stack>
  );
}
