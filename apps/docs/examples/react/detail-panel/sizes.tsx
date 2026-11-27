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
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

type Size = 'sm' | 'md' | 'lg';

const FIELDS = [
  { term: 'Customer', value: 'Meridian Controls Group' },
  { term: 'Account owner', value: 'Marta Silva' },
  { term: 'Payment terms', value: 'Net 30' },
  { term: 'Total', value: '$4,280.00' },
];

const LINES = [
  { term: 'PT-200 pressure transmitter', value: '12 × $184.00' },
  { term: 'VC-40 control valve', value: '4 × $392.00' },
  { term: 'Calibration kit', value: '1 × $504.00' },
];

export default function DetailPanelSizesExample() {
  const [size, setSize] = useState<Size>('md');

  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Panel size"
        onValueChange={(value) => setSize(value as Size)}
        value={size}
      >
        <Segment value="sm">Small</Segment>
        <Segment value="md">Medium</Segment>
        <Segment value="lg">Large</Segment>
      </SegmentedControl>
      <DetailPanel size={size} recordKey="SO-2026-01842">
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
            <DescriptionList>
              {LINES.map((line) => (
                <DescriptionListItem key={line.term}>
                  <DescriptionListTerm>{line.term}</DescriptionListTerm>
                  <DescriptionListDescription>{line.value}</DescriptionListDescription>
                </DescriptionListItem>
              ))}
            </DescriptionList>
          </DetailPanelSection>
          <DetailPanelSection label="Payments" name="payments">
            <Text size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</Text>
          </DetailPanelSection>
        </DetailPanelBody>
      </DetailPanel>
    </Stack>
  );
}
