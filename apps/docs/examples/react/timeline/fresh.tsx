import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { useState } from 'react';

const loaded = [
  { time: '2026-09-14T10:05:00', title: 'Order SO-7702 packed' },
  { time: '2026-09-14T09:40:00', title: 'Order SO-7701 picked' },
  { time: '2026-09-14T09:15:00', title: 'Wave 42 released' },
];

const incoming = [
  { time: '2026-09-14T10:20:00', title: 'Order SO-7703 packed' },
  { time: '2026-09-14T10:35:00', title: 'Order SO-7704 packed' },
  { time: '2026-09-14T10:50:00', title: 'Order SO-7705 packed' },
];

export default function TimelineFresh() {
  const [arrived, setArrived] = useState(2);
  const [revealed, setRevealed] = useState(0);

  const events = [...incoming.slice(0, revealed).reverse(), ...loaded];

  return (
    <Stack gap={4}>
      <Timeline
        freshCount={arrived - revealed}
        label="Packing activity"
        mode="feed"
        onReveal={() => {
          setRevealed(arrived);
        }}
        order="newest-first"
      >
        {events.map((event) => (
          <TimelineItem key={event.time} time={event.time} title={event.title} />
        ))}
      </Timeline>

      <Inline>
        <Button
          disabled={arrived === incoming.length}
          onClick={() => {
            setArrived(arrived + 1);
          }}
        >
          Receive an event
        </Button>
      </Inline>
    </Stack>
  );
}
