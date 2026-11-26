import { useState } from 'react';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SegmentedControlControlled() {
  const [status, setStatus] = useState('packed');

  return (
    <Stack gap={3}>
      <SegmentedControl
        aria-label="Order SO-10482 status"
        onValueChange={(value, request) => {
          if (request.previous === 'delivered') request.cancel();
          else setStatus(value);
        }}
        value={status}
      >
        <Segment value="packed">Packed</Segment>
        <Segment value="shipped">Shipped</Segment>
        <Segment value="delivered">Delivered</Segment>
      </SegmentedControl>
      <Text size="sm" tone="muted">
        SO-10482 is {status}. A delivered order stays delivered.
      </Text>
    </Stack>
  );
}
