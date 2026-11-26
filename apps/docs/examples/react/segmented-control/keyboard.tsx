import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SegmentedControlKeyboard() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Nothing chosen: Tab lands on Standard.
        </Text>
        <SegmentedControl aria-label="Shipping method, none chosen">
          <Segment value="standard">Standard</Segment>
          <Segment value="express">Express</Segment>
          <Segment value="overnight">Overnight</Segment>
        </SegmentedControl>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Express chosen: Tab lands on Express.
        </Text>
        <SegmentedControl aria-label="Shipping method, express chosen" defaultValue="express">
          <Segment value="standard">Standard</Segment>
          <Segment value="express">Express</Segment>
          <Segment value="overnight">Overnight</Segment>
        </SegmentedControl>
      </Stack>
    </Stack>
  );
}
