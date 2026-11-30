import { Avatar } from '@slotted/react/avatar';
import { Button } from '@slotted/react/button';
import {
  Collapsible,
  CollapsibleHeader,
  CollapsiblePanel,
  CollapsibleTrigger,
} from '@slotted/react/collapsible';
import { Link } from '@slotted/react/link';
import { Timeline, TimelineItem } from '@slotted/react/timeline';

export default function TimelineContent() {
  return (
    <Timeline autoComplete label="Order SO-7714 activity">
      <TimelineItem
        actor="Ana Ribeiro"
        description="Total changed from $4,200.00 to $3,860.00."
        marker={
          <Avatar
            name="Ana Ribeiro"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Ana%20Ribeiro&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
        }
        time="2026-09-12T10:15:00"
        title="Approved the revised quote for the shipment program"
      />
      <TimelineItem
        actions={
          <Button size="sm" variant="outline">
            Retry payment
          </Button>
        }
        current
        description="The card ending 4402 was declined."
        time="2026-09-14T08:50:00"
        title={<Link href="#invoice-4821">Payment failed</Link>}
        tone="danger"
      >
        <Collapsible>
          <CollapsibleHeader>
            <CollapsibleTrigger>View the issuer response</CollapsibleTrigger>
          </CollapsibleHeader>
          <CollapsiblePanel>Code 05: do not honor.</CollapsiblePanel>
        </Collapsible>
      </TimelineItem>
    </Timeline>
  );
}
