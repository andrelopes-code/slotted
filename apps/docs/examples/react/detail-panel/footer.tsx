import { ActionBar, ActionBarAction, ActionBarActions } from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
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

const LINES = [
  { term: 'PT-200 pressure transmitter', value: '12 × $184.00' },
  { term: 'VC-40 control valve', value: '4 × $392.00' },
  { term: 'Calibration kit', value: '1 × $504.00' },
  { term: 'FM-12 flow meter', value: '6 × $641.00' },
  { term: 'Mounting bracket', value: '24 × $18.50' },
  { term: 'Cable gland set', value: '10 × $32.00' },
];

const HISTORY = [
  { term: 'March 12', value: 'Created by Marta Silva' },
  { term: 'March 13', value: 'Credit approved by Finance' },
  { term: 'March 14', value: 'Picked at the Reno warehouse' },
  { term: 'March 15', value: 'Invoice INV-20877 issued' },
  { term: 'March 16', value: 'Reminder sent to the customer' },
];

export default function DetailPanelFooterExample() {
  return (
    <DetailPanel
      footer={
        <ActionBar aria-label="Order actions" variant="plain">
          <ActionBarActions>
            <ActionBarAction>
              <Button variant="ghost">Close</Button>
            </ActionBarAction>
            <ActionBarAction>
              <Button tone="accent">Record payment</Button>
            </ActionBarAction>
          </ActionBarActions>
        </ActionBar>
      }
      recordKey="SO-2026-01842"
      scroll="self"
      style={{ blockSize: '24rem' }}
    >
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
      <DetailPanelBody>
        <DetailPanelSection count={6} label="Lines" name="lines">
          <DescriptionList>
            {LINES.map((line) => (
              <DescriptionListItem key={line.term}>
                <DescriptionListTerm>{line.term}</DescriptionListTerm>
                <DescriptionListDescription>{line.value}</DescriptionListDescription>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </DetailPanelSection>
        <DetailPanelSection label="History" name="history">
          <DescriptionList>
            {HISTORY.map((event) => (
              <DescriptionListItem key={event.term}>
                <DescriptionListTerm>{event.term}</DescriptionListTerm>
                <DescriptionListDescription>{event.value}</DescriptionListDescription>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </DetailPanelSection>
      </DetailPanelBody>
    </DetailPanel>
  );
}
