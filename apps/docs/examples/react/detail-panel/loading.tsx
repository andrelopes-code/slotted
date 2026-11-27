import { useState } from 'react';

import { DetailPanel, DetailPanelBody, DetailPanelSection } from '@slotted/react/detail-panel';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

const FIELDS = [
  { term: 'Customer', value: 'Meridian Controls Group' },
  { term: 'Account owner', value: 'Marta Silva' },
  { term: 'Payment terms', value: 'Net 30' },
  { term: 'Total', value: '$4,280.00' },
];

export default function DetailPanelLoadingExample() {
  const [loading, setLoading] = useState(true);

  return (
    <Stack gap={5}>
      <Switch checked={loading} onCheckedChange={setLoading}>
        The order is loading
      </Switch>
      <DetailPanel loading={loading} recordKey="SO-2026-01842">
        <PageHeader loading={loading}>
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
          aside={
            <DescriptionList>
              {FIELDS.map((field) => (
                <DescriptionListItem key={field.term}>
                  <DescriptionListTerm>{field.term}</DescriptionListTerm>
                  <DescriptionListDescription>{field.value}</DescriptionListDescription>
                </DescriptionListItem>
              ))}
            </DescriptionList>
          }
        >
          <DetailPanelSection count={3} label="Lines" name="lines">
            <Text size="sm">
              PT-200 pressure transmitter, VC-40 control valve and a calibration kit.
            </Text>
          </DetailPanelSection>
          <DetailPanelSection label="Payments" name="payments">
            <Text size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</Text>
          </DetailPanelSection>
        </DetailPanelBody>
      </DetailPanel>
    </Stack>
  );
}
