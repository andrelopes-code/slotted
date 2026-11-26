import {
  Segment,
  SegmentedControl,
  SegmentedControlDefaultsProvider,
} from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';

export default function SegmentedControlDefaults() {
  return (
    <SegmentedControlDefaultsProvider fullWidth size="sm">
      <Stack gap={4}>
        <SegmentedControl aria-label="Report period" defaultValue="month">
          <Segment value="week">Week</Segment>
          <Segment value="month">Month</Segment>
          <Segment value="quarter">Quarter</Segment>
        </SegmentedControl>
        <SegmentedControl aria-label="Compare against" defaultValue="last-year">
          <Segment value="last-period">Last period</Segment>
          <Segment value="last-year">Last year</Segment>
        </SegmentedControl>
        <SegmentedControl aria-label="Chart type" defaultValue="bars" fullWidth={false} size="md">
          <Segment value="bars">Bars</Segment>
          <Segment value="lines">Lines</Segment>
        </SegmentedControl>
      </Stack>
    </SegmentedControlDefaultsProvider>
  );
}
