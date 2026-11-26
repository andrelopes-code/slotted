import { Segment, SegmentedControl } from '@slotted/react/segmented-control';

export default function SegmentedControlBasic() {
  return (
    <SegmentedControl aria-label="Revenue period" defaultValue="week">
      <Segment value="day">Day</Segment>
      <Segment value="week">Week</Segment>
      <Segment value="month">Month</Segment>
    </SegmentedControl>
  );
}
