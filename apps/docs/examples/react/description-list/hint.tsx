import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListHint,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';

const ROWS = [
  {
    term: 'Reorder point',
    hint: 'The stock level that triggers a purchase order.',
    value: '120 units',
  },
  {
    term: 'Safety stock',
    hint: 'Units held back to absorb a spike in demand.',
    value: '40 units',
  },
  {
    term: 'Lead time',
    hint: 'Days between the purchase order and the delivery.',
    value: '6 days',
  },
];

export default function DescriptionListHintExample() {
  return (
    <DescriptionList variant="ruled">
      {ROWS.map(({ term, hint, value }) => (
        <DescriptionListItem key={term}>
          <DescriptionListTerm>
            {term}
            <DescriptionListHint>{hint}</DescriptionListHint>
          </DescriptionListTerm>
          <DescriptionListDescription>{value}</DescriptionListDescription>
        </DescriptionListItem>
      ))}
    </DescriptionList>
  );
}
