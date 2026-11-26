import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlOrientation() {
  return (
    <SegmentedControl aria-label="Payment terms" defaultValue="net-30" orientation="vertical">
      <Segment value="net-15">Net 15</Segment>
      <Segment value="net-30">Net 30</Segment>
      <Segment value="net-60">Net 60</Segment>
    </SegmentedControl>
  );
}
