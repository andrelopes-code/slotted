import {
  PageHeader,
  PageHeaderDefaultsProvider,
  PageHeaderHeading,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';

export default function PageHeaderDefaults() {
  return (
    <PageHeaderDefaultsProvider collapse="manual" level="2" material size="sm" variant="floating">
      <Stack gap={4}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Inbound shipments</PageHeaderHeading>
                <PageHeaderSubheading>Takes every default of the provider</PageHeaderSubheading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
        <PageHeader level="1" size="lg" variant="band">
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Warehouse operations</PageHeaderHeading>
                <PageHeaderSubheading>States level, size and variant itself</PageHeaderSubheading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
      </Stack>
    </PageHeaderDefaultsProvider>
  );
}
