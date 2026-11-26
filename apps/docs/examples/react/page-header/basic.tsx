import { Button } from '@slotted/react/button';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderArea,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';
import { Tag } from '@slotted/react/tag';
import { Toolbar } from '@slotted/react/toolbar';

export default function PageHeaderBasic() {
  return (
    <PageHeader>
      <PageHeaderTitleArea>
        <PageHeaderTitleRow>
          <PageHeaderTitle>
            <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
            <PageHeaderMarks>
              <Tag tone="warning">Under review</Tag>
            </PageHeaderMarks>
            <PageHeaderSubheading>Aurora Logistics LLC</PageHeaderSubheading>
          </PageHeaderTitle>
          <PageHeaderActions>
            <Toolbar aria-label="Order actions">
              <Button variant="outline">Reject</Button>
              <Button tone="accent">Approve</Button>
            </Toolbar>
          </PageHeaderActions>
        </PageHeaderTitleRow>
      </PageHeaderTitleArea>
      <PageHeaderArea>
        <PageHeaderContent>
          <PageHeaderDescription>
            Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
            September 24, 2026, with payment due 45 days after the invoice.
          </PageHeaderDescription>
        </PageHeaderContent>
      </PageHeaderArea>
      <PageHeaderControls>
        <PageHeaderToggle />
        <PageHeaderPin />
      </PageHeaderControls>
    </PageHeader>
  );
}
