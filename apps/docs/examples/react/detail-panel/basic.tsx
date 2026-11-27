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
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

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

export default function DetailPanelBasicExample() {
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
        <DetailPanelSection label="History" name="history">
          <Text size="sm">Created by Marta Silva on March 12, 2026.</Text>
        </DetailPanelSection>
      </DetailPanelBody>
    </DetailPanel>
  );
}
