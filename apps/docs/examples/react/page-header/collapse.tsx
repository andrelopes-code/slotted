import {
  PageHeader,
  PageHeaderArea,
  PageHeaderContent,
  PageHeaderControls,
  PageHeaderDescription,
  PageHeaderHeading,
  PageHeaderPin,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';

export default function PageHeaderCollapse() {
  return (
    <Stack gap={6}>
      <PageHeader collapse="scroll">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Inbound shipments</PageHeaderHeading>
              <PageHeaderSubheading>collapse scroll, the default</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
        <PageHeaderArea>
          <PageHeaderContent>
            <PageHeaderDescription>
              Shipments from 14 carriers due at the Tacoma dock this week. The area folds when the
              page scrolls past it, and the toggle folds it at rest.
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeaderArea>
        <PageHeaderControls>
          <PageHeaderToggle />
          <PageHeaderPin />
        </PageHeaderControls>
      </PageHeader>
      <PageHeader collapse="manual">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Outbound shipments</PageHeaderHeading>
              <PageHeaderSubheading>collapse manual, the whole header stays</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
        <PageHeaderArea>
          <PageHeaderContent>
            <PageHeaderDescription>
              Orders loaded for the Reno and Portland routes. Scrolling never moves this area; only
              the toggle, the pin and the application do.
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeaderArea>
        <PageHeaderControls>
          <PageHeaderToggle />
          <PageHeaderPin />
        </PageHeaderControls>
      </PageHeader>
    </Stack>
  );
}
