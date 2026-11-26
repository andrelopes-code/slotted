import { Inline } from '@slotted/react/inline';
import { TableOfContents } from '@slotted/react/table-of-contents';

const items = [
  { id: 'size-orders', label: 'Orders' },
  { id: 'size-shipments', label: 'Shipments' },
  { id: 'size-returns', label: 'Returns' },
];

export default function TableOfContentsSizes() {
  return (
    <Inline align="start" gap={8}>
      <TableOfContents defaultValue="size-shipments" items={items} label="Small" size="sm" />
      <TableOfContents defaultValue="size-shipments" items={items} label="Medium" size="md" />
      <TableOfContents defaultValue="size-shipments" items={items} label="Large" size="lg" />
    </Inline>
  );
}
