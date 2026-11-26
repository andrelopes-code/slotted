import { Stack } from '@slotted/react/stack';
import { TableOfContents, TableOfContentsDefaultsProvider } from '@slotted/react/table-of-contents';

const items = [
  { id: 'def-overview', label: 'Overview' },
  { id: 'def-pricing', label: 'Pricing' },
  { id: 'def-delivery', label: 'Delivery' },
];

export default function TableOfContentsDefaults() {
  return (
    <TableOfContentsDefaultsProvider numbered size="sm">
      <Stack gap={5}>
        <TableOfContents items={items} label="Inherits the provider" />
        <TableOfContents items={items} label="States its own size" size="lg" />
      </Stack>
    </TableOfContentsDefaultsProvider>
  );
}
