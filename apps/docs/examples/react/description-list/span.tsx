import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';

export default function DescriptionListSpanExample() {
  return (
    <DescriptionList columns={2} termWidth="8rem" variant="ruled">
      <DescriptionListItem>
        <DescriptionListTerm>Supplier</DescriptionListTerm>
        <DescriptionListDescription>Meridian Packaging</DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem>
        <DescriptionListTerm>Lead time</DescriptionListTerm>
        <DescriptionListDescription>6 days</DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem span={2}>
        <DescriptionListTerm>Delivery address</DescriptionListTerm>
        <DescriptionListDescription>
          Dock 4, 120 Harbor Road, 3011 AB Rotterdam, Netherlands
        </DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem span={3}>
        <DescriptionListTerm>Receiving window</DescriptionListTerm>
        <DescriptionListDescription>Tuesday and Friday, 06:00 to 10:00</DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem>
        <DescriptionListTerm>Payment terms</DescriptionListTerm>
        <DescriptionListDescription>Net 30</DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem>
        <DescriptionListTerm>Currency</DescriptionListTerm>
        <DescriptionListDescription>EUR</DescriptionListDescription>
      </DescriptionListItem>
    </DescriptionList>
  );
}
