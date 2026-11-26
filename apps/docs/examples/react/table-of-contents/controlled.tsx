import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';
import { Text } from '@slotted/react/typography';

const items = [
  { id: 'ctrl-overview', label: 'Overview' },
  { id: 'ctrl-line-items', label: 'Line items' },
  { id: 'ctrl-approvals', label: 'Approvals' },
  { id: 'ctrl-payment-terms', label: 'Payment terms' },
];

export default function TableOfContentsControlled() {
  const [value, setValue] = useState<string | null>('ctrl-line-items');
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={3}>
      <TableOfContents
        items={items}
        label="Purchase order PO-4417"
        layout="collapsed"
        onOpenChange={setOpen}
        onValueChange={setValue}
        open={open}
        value={value}
      />
      <Text size="sm" tone="muted">
        Current: {value ?? 'none'}. The list is {open ? 'open' : 'closed'}.
      </Text>
      <Inline>
        <Button onClick={() => setOpen(true)}>Open the list</Button>
      </Inline>
    </Stack>
  );
}
