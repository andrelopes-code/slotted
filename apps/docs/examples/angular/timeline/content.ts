import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import {
  SlCollapsible,
  SlCollapsibleHeader,
  SlCollapsiblePanel,
  SlCollapsibleTrigger,
} from '@slotted/angular/collapsible';
import { SlLink } from '@slotted/angular/link';
import {
  SlTimeline,
  SlTimelineActions,
  SlTimelineItem,
  SlTimelineList,
  SlTimelineMarker,
  SlTimelineTitle,
} from '@slotted/angular/timeline';

@Component({
  selector: 'app-timeline-content',
  imports: [
    SlAvatar,
    SlButton,
    SlCollapsible,
    SlCollapsibleHeader,
    SlCollapsiblePanel,
    SlCollapsibleTrigger,
    SlLink,
    SlTimeline,
    SlTimelineActions,
    SlTimelineItem,
    SlTimelineList,
    SlTimelineMarker,
    SlTimelineTitle,
  ],
  template: `
    <div slTimeline autoComplete label="Order SO-7714 activity">
      <ol slTimelineList>
        <li
          slTimelineItem
          actor="Ana Ribeiro"
          description="Total changed from $4,200.00 to $3,860.00."
          time="2026-09-12T10:15:00"
          title="Approved the revised quote for the shipment program"
        >
          <span
            slTimelineMarker
            slAvatar
            name="Ana Ribeiro"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Ana%20Ribeiro&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          ></span>
        </li>
        <li
          slTimelineItem
          current
          description="The card ending 4402 was declined."
          time="2026-09-14T08:50:00"
          tone="danger"
        >
          <div slTimelineTitle><a slLink href="#invoice-4821">Payment failed</a></div>
          <div slCollapsible>
            <div slCollapsibleHeader>
              <button slCollapsibleTrigger>View the issuer response</button>
            </div>
            <div slCollapsiblePanel>Code 05: do not honor.</div>
          </div>
          <div slTimelineActions>
            <button slButton size="sm" variant="outline">Retry payment</button>
          </div>
        </li>
      </ol>
    </div>
  `,
})
export class TimelineContentExample {}
