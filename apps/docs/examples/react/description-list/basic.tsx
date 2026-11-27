import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';

const PAIRS = [
  { term: 'Order', value: 'SO-10482' },
  { term: 'Customer', value: 'Harbor Street Grocers' },
  { term: 'Carrier', value: 'Kestrel Freight' },
  { term: 'Ship date', value: '12 March 2026' },
  { term: 'Total', value: '€4,280.00' },
];

export default function DescriptionListBasicExample() {
  return (
    <DescriptionList>
      {PAIRS.map(({ term, value }) => (
        <DescriptionListItem key={term}>
          <DescriptionListTerm>{term}</DescriptionListTerm>
          <DescriptionListDescription>{value}</DescriptionListDescription>
        </DescriptionListItem>
      ))}
    </DescriptionList>
  );
}
