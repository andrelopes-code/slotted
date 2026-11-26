import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';

export default function SegmentedControlVariants() {
  return (
    <Stack gap={5}>
      <SegmentedControl aria-label="Sales period" defaultValue="quarter" variant="track">
        <Segment value="month">Month</Segment>
        <Segment value="quarter">Quarter</Segment>
        <Segment value="year">Year</Segment>
      </SegmentedControl>
      <SegmentedControl aria-label="Order status" defaultValue="open" variant="underline">
        <Segment value="all">All</Segment>
        <Segment value="open">Open</Segment>
        <Segment value="shipped">Shipped</Segment>
        <Segment value="delayed">Delayed</Segment>
      </SegmentedControl>
    </Stack>
  );
}
