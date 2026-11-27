import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import {
  Timeline,
  TimelineDefaultsProvider,
  TimelineGroup,
  TimelineItem,
} from '@slotted/react/timeline';
import { useState } from 'react';

export default function TimelineGroups() {
  const [lastWeekOpen, setLastWeekOpen] = useState(false);

  return (
    <TimelineDefaultsProvider level={4}>
      <Stack gap={4}>
        <Timeline label="Shipment SH-9021 history" order="newest-first">
          <TimelineGroup collapsible label="Today">
            <TimelineItem time="2026-09-14T09:50:00" title="Out for delivery" />
            <TimelineItem time="2026-09-14T06:15:00" title="Arrived at the Seattle hub" />
          </TimelineGroup>

          <TimelineGroup
            collapsible
            label="Last week"
            onOpenChange={setLastWeekOpen}
            open={lastWeekOpen}
          >
            <TimelineItem time="2026-09-10T16:40:00" title="Left the Reno warehouse" />
            <TimelineItem time="2026-09-09T13:00:00" title="Picked up by the carrier" />
          </TimelineGroup>

          <TimelineGroup label="Earlier">
            <TimelineItem time="2026-09-02T10:20:00" title="Order confirmed" />
          </TimelineGroup>
        </Timeline>

        <Inline>
          <Button
            onClick={() => {
              setLastWeekOpen(!lastWeekOpen);
            }}
          >
            Toggle last week
          </Button>
        </Inline>
      </Stack>
    </TimelineDefaultsProvider>
  );
}
