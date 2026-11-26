import { useState } from 'react';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';

type History = 'push' | 'replace' | 'none';

const items = [
  { id: 'route-orders', label: 'Orders' },
  { id: 'route-invoices', label: 'Invoices' },
  { id: 'route-payments', label: 'Payments' },
];

export default function TableOfContentsHistory() {
  const [history, setHistory] = useState<History>('replace');

  const handleChange = (next: string) => {
    if (next === 'push' || next === 'replace' || next === 'none') setHistory(next);
  };

  return (
    <Stack gap={4}>
      <SegmentedControl aria-label="URL update" onValueChange={handleChange} value={history}>
        <Segment value="push">push</Segment>
        <Segment value="replace">replace</Segment>
        <Segment value="none">none</Segment>
      </SegmentedControl>
      <TableOfContents history={history} items={items} label="Account" />
    </Stack>
  );
}
