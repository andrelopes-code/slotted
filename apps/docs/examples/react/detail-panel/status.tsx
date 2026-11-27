import { useState } from 'react';

import { DetailPanel, DetailPanelBody, DetailPanelSection } from '@slotted/react/detail-panel';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import {
  ResultState,
  ResultStateContent,
  ResultStateDescription,
  ResultStateTitle,
} from '@slotted/react/result-state';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

type Status = 'ready' | 'not-found' | 'error';

const MESSAGES = {
  'not-found': {
    title: 'This order no longer exists',
    description: 'SO-2026-01900 was deleted on March 14, 2026.',
  },
  error: {
    title: 'The order could not be loaded',
    description: 'The orders service did not answer. Try again in a moment.',
  },
};

export default function DetailPanelStatusExample() {
  const [status, setStatus] = useState<Status>('not-found');
  const message = MESSAGES[status === 'error' ? 'error' : 'not-found'];

  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Record status"
        onValueChange={(value) => setStatus(value as Status)}
        value={status}
      >
        <Segment value="ready">Ready</Segment>
        <Segment value="not-found">Not found</Segment>
        <Segment value="error">Error</Segment>
      </SegmentedControl>
      <DetailPanel recordKey="SO-2026-01900" status={status}>
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Sales order SO-2026-01900</PageHeaderHeading>
                <PageHeaderSubheading>Meridian Controls Group</PageHeaderSubheading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
        <DetailPanelBody
          message={
            <ResultState status={status === 'error' ? 'error' : 'not-found'}>
              <ResultStateContent>
                <ResultStateTitle>{message.title}</ResultStateTitle>
                <ResultStateDescription>{message.description}</ResultStateDescription>
              </ResultStateContent>
            </ResultState>
          }
        >
          <DetailPanelSection label="Lines" name="lines">
            <Text size="sm">Three lines, $4,280.00 in total.</Text>
          </DetailPanelSection>
        </DetailPanelBody>
      </DetailPanel>
    </Stack>
  );
}
