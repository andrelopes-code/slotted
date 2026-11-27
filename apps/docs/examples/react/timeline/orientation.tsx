import { Timeline, TimelineItem } from '@slotted/react/timeline';

export default function TimelineOrientation() {
  return (
    <Timeline autoComplete label="Purchase order PO-3310" orientation="horizontal">
      <TimelineItem description="Ana Ribeiro" time="2026-09-02T09:00:00" title="Requested" />
      <TimelineItem description="Marcus Webb" time="2026-09-03T15:20:00" title="Approved" />
      <TimelineItem
        current
        description="Delmar Supply"
        time="2026-09-04T08:45:00"
        title="Ordered"
      />
      <TimelineItem description="Dock 2, Reno" title="Received" />
    </Timeline>
  );
}
