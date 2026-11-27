import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';

export default function DescriptionListEmptyExample() {
  return (
    <DescriptionList variant="ruled">
      <DescriptionListItem>
        <DescriptionListTerm>Account manager</DescriptionListTerm>
        <DescriptionListDescription>Dana Whitfield</DescriptionListDescription>
      </DescriptionListItem>

      <DescriptionListItem>
        <DescriptionListTerm>Secondary contact</DescriptionListTerm>
        <DescriptionListDescription empty />
      </DescriptionListItem>

      <DescriptionListItem>
        <DescriptionListTerm>Purchase order</DescriptionListTerm>
        <DescriptionListDescription empty placeholder="Not issued yet" />
      </DescriptionListItem>
    </DescriptionList>
  );
}
