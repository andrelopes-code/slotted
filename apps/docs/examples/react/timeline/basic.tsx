import { Timeline, TimelineItem } from '@slotted/react/timeline';

export default function TimelineBasic() {
  return (
    <Timeline autoComplete label="Invoice INV-4821 activity">
      <TimelineItem
        actor="Ana Ribeiro"
        description="Draft for Solaris Freight, $18,240.00."
        time="2026-09-08T09:12:00"
        title="Invoice created"
      />
      <TimelineItem
        actor="Marcus Webb"
        description="Sent to the accounts payable team."
        time="2026-09-09T14:05:00"
        title="Invoice sent"
      />
      <TimelineItem
        current
        description="Bank transfer, reference 20260914-0042."
        time="2026-09-14T10:32:00"
        title="Payment received"
        tone="success"
      />
      <TimelineItem description="Waits for the month-end close." title="Reconciled" />
    </Timeline>
  );
}
