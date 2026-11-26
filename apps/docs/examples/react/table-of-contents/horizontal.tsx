import { TableOfContents } from '@slotted/react/table-of-contents';

const items = [
  { id: 'bar-forecast', label: 'Demand forecast' },
  {
    id: 'bar-replenishment',
    label: 'Replenishment',
    children: [
      { id: 'bar-reorder-points', label: 'Reorder points' },
      { id: 'bar-safety-stock', label: 'Safety stock' },
    ],
  },
  { id: 'bar-suppliers', label: 'Supplier performance' },
  { id: 'bar-carriers', label: 'Carrier scorecards' },
  { id: 'bar-warehouses', label: 'Warehouse capacity' },
  { id: 'bar-exceptions', label: 'Exceptions' },
];

export default function TableOfContentsHorizontal() {
  return <TableOfContents defaultValue="bar-replenishment" items={items} layout="horizontal" />;
}
