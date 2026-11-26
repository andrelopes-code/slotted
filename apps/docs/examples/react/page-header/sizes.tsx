import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';

export default function PageHeaderSizes() {
  return (
    <Stack gap={4}>
      <PageHeader level="1" size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Warehouse operations</PageHeaderHeading>
              <PageHeaderSubheading>
                size lg, level 1: the landing screen of a module
              </PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <PageHeader level="2" size="md">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Inbound shipments</PageHeaderHeading>
              <PageHeaderSubheading>size md, level 2: the title of a screen</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <PageHeader level="3" size="sm">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Dock schedule</PageHeaderHeading>
              <PageHeaderSubheading>size sm, level 3: a header inside a pane</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
    </Stack>
  );
}
