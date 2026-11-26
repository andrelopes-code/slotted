import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { MenuContent, MenuItem } from '@slotted/react/menu';
import {
  SplitButton,
  SplitButtonMenu,
  SplitButtonMenuTrigger,
  SplitButtonPrimary,
} from '@slotted/react/split-button';
import { Text } from '@slotted/react/typography';

export default function SplitButtonControlled() {
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState('Closed');

  return (
    <Inline align="center" gap={3} wrap="wrap">
      <SplitButton>
        <SplitButtonPrimary>Create purchase order</SplitButtonPrimary>
        <SplitButtonMenu
          onOpenChange={(next, request) => {
            setOpen(next);
            setLast(`${next ? 'Opened' : 'Closed'} by ${request.reason}`);
          }}
          open={open}
        >
          <SplitButtonMenuTrigger aria-label="More purchase order options" />
          <MenuContent>
            <MenuItem>Create from template</MenuItem>
            <MenuItem>Duplicate last order</MenuItem>
          </MenuContent>
        </SplitButtonMenu>
      </SplitButton>
      <Button onClick={() => setOpen(true)} variant="ghost">
        Open from code
      </Button>
      <Text size="sm" tone="muted">
        {last}
      </Text>
    </Inline>
  );
}
