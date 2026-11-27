import { Timeline, TimelineItem } from '@slotted/react/timeline';
import { useState } from 'react';

const events = [
  { actor: 'Ana Ribeiro', time: '2026-09-14T10:40:00', title: 'Receiving closed on dock 2' },
  { actor: 'Marcus Webb', time: '2026-09-14T09:55:00', title: 'Pallet P-3381 moved to aisle 9' },
  { actor: 'Ana Ribeiro', time: '2026-09-14T09:10:00', title: 'Cycle count CC-0912 started' },
  { actor: 'Priya Nair', time: '2026-09-14T08:30:00', title: 'Carrier Delmar checked in' },
  { actor: 'Marcus Webb', time: '2026-09-13T17:45:00', title: 'Outbound wave 41 released' },
  { actor: 'Priya Nair', time: '2026-09-13T16:20:00', title: 'Returns batch RB-77 inspected' },
  { actor: 'Ana Ribeiro', time: '2026-09-13T15:05:00', title: 'Replenishment task completed' },
  { actor: 'Marcus Webb', time: '2026-09-13T13:30:00', title: 'Dock 4 door repaired' },
  { actor: 'Priya Nair', time: '2026-09-13T11:00:00', title: 'Inbound shipment IB-2210 received' },
];

export default function TimelineFeed() {
  const [shown, setShown] = useState(4);
  const [loading, setLoading] = useState(false);

  function handleLoadMore() {
    setLoading(true);
    setTimeout(() => {
      setShown((count) => Math.min(count + 3, events.length));
      setLoading(false);
    }, 800);
  }

  return (
    <Timeline
      count={events.length}
      growing={shown < events.length ? 'button' : 'none'}
      label="Warehouse activity"
      loading={loading}
      mode="feed"
      onLoadMore={handleLoadMore}
      order="newest-first"
    >
      {events.slice(0, shown).map((event) => (
        <TimelineItem actor={event.actor} key={event.time} time={event.time} title={event.title} />
      ))}
    </Timeline>
  );
}
