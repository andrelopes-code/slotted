import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';

export default function SegmentedControlSizes() {
  return (
    <Stack gap={4}>
      <SegmentedControl aria-label="Revenue period" defaultValue="week" size="sm">
        <Segment value="day">Day</Segment>
        <Segment value="week">Week</Segment>
        <Segment value="month">Month</Segment>
      </SegmentedControl>
      <SegmentedControl aria-label="Catalog layout" defaultValue="list" size="md">
        <Segment value="grid">Grid</Segment>
        <Segment value="list">List</Segment>
      </SegmentedControl>
      <SegmentedControl aria-label="Shipping speed" defaultValue="express" size="lg">
        <Segment value="standard">Standard</Segment>
        <Segment value="express">Express</Segment>
        <Segment value="overnight">Overnight</Segment>
      </SegmentedControl>
    </Stack>
  );
}
