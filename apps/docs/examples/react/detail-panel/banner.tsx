import { Alert, AlertActions, AlertContent, AlertTitle } from '@slotted/react/alert';
import { Button } from '@slotted/react/button';
import { DetailPanel, DetailPanelBody, DetailPanelSection } from '@slotted/react/detail-panel';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

export default function DetailPanelBannerExample() {
  return (
    <DetailPanel recordKey="SO-2026-01842">
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Sales order SO-2026-01842</PageHeaderHeading>
              <PageHeaderMarks>
                <Tag tone="warning">Awaiting payment</Tag>
              </PageHeaderMarks>
              <PageHeaderSubheading>Meridian Controls Group</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <DetailPanelBody
        banner={
          <Alert tone="warning">
            <AlertContent>
              <AlertTitle>Marta Silva registered a payment two minutes ago</AlertTitle>
            </AlertContent>
            <AlertActions>
              <Button size="sm" tone="warning">
                Reload
              </Button>
            </AlertActions>
          </Alert>
        }
      >
        <DetailPanelSection label="Payments" name="payments">
          <Text size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</Text>
        </DetailPanelSection>
      </DetailPanelBody>
    </DetailPanel>
  );
}
