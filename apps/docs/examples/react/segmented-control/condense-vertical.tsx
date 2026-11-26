import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlCondenseVertical() {
  return (
    <SegmentedControl aria-label="Fulfilment stage" condense="vertical" defaultValue="pick">
      <Segment value="payment">Awaiting payment</Segment>
      <Segment value="pick">Ready to pick</Segment>
      <Segment value="packed">Packed for carrier</Segment>
      <Segment value="delivered">Delivered to customer</Segment>
    </SegmentedControl>
  );
}
