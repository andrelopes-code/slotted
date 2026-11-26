import { TableOfContents } from '@slotted/react/table-of-contents';

const items = [
  { id: 'phone-summary', label: 'Order summary' },
  { id: 'phone-items', label: 'Items' },
  { id: 'phone-shipping', label: 'Shipping' },
  { id: 'phone-payment', label: 'Payment' },
  { id: 'phone-history', label: 'Order history' },
];

export default function TableOfContentsCollapsed() {
  return (
    <TableOfContents
      defaultValue="phone-shipping"
      items={items}
      label="On this page"
      layout="collapsed"
    />
  );
}
