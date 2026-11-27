import {
  DetailPanel,
  DetailPanelBody,
  DetailPanelDefaultsProvider,
  DetailPanelSection,
  DetailPanelTabs,
} from '@slotted/react/detail-panel';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderSubheading,
  PageHeaderTabs,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function DetailPanelDefaultsExample() {
  return (
    <DetailPanelDefaultsProvider aside="start" layout="tabs" size="sm">
      <Stack gap={6}>
        <DetailPanel recordKey="SO-2026-01842">
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>Sales order SO-2026-01842</PageHeaderHeading>
                  <PageHeaderSubheading>Meridian Controls Group</PageHeaderSubheading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
            </PageHeaderTitleArea>
            <PageHeaderTabs>
              <DetailPanelTabs label="Order sections" />
            </PageHeaderTabs>
          </PageHeader>
          <DetailPanelBody aside={<Text size="sm">Total $4,280.00, net 30.</Text>}>
            <DetailPanelSection label="Lines" name="lines">
              <Text size="sm">Three lines.</Text>
            </DetailPanelSection>
            <DetailPanelSection label="Payments" name="payments">
              <Text size="sm">No payment registered.</Text>
            </DetailPanelSection>
          </DetailPanelBody>
        </DetailPanel>
        <DetailPanel aside="end" layout="stacked" recordKey="SO-2026-01851">
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>Sales order SO-2026-01851</PageHeaderHeading>
                  <PageHeaderSubheading>Kestrel Freight</PageHeaderSubheading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
            </PageHeaderTitleArea>
            <PageHeaderTabs>
              <DetailPanelTabs label="Order sections" />
            </PageHeaderTabs>
          </PageHeader>
          <DetailPanelBody aside={<Text size="sm">Total $7,315.50, net 45.</Text>}>
            <DetailPanelSection label="Lines" name="lines">
              <Text size="sm">Five lines.</Text>
            </DetailPanelSection>
            <DetailPanelSection label="Payments" name="payments">
              <Text size="sm">Paid in full on March 20, 2026.</Text>
            </DetailPanelSection>
          </DetailPanelBody>
        </DetailPanel>
      </Stack>
    </DetailPanelDefaultsProvider>
  );
}
