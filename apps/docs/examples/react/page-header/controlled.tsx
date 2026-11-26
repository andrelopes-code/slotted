import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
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
import { Text } from '@slotted/react/typography';

export default function PageHeaderControlled() {
  const [expanded, setExpanded] = useState(true);
  const [pinned, setPinned] = useState(false);
  const [reason, setReason] = useState('none yet');

  return (
    <Stack gap={4}>
      <PageHeader
        expanded={expanded}
        onExpandedChange={(next, request) => {
          setExpanded(next);
          setReason(request.reason);
        }}
        onPinnedChange={setPinned}
        pinned={pinned}
      >
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Month-end close</PageHeaderHeading>
              <PageHeaderSubheading>Finance, September 2026</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
        <PageHeaderArea>
          <PageHeaderContent>
            <PageHeaderDescription>
              Reconciliation of 14 bank accounts, accruals for open purchase orders, and the
              intercompany balances of the three subsidiaries.
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeaderArea>
        <PageHeaderControls>
          <PageHeaderToggle />
          <PageHeaderPin />
        </PageHeaderControls>
      </PageHeader>
      <Inline gap={2}>
        <Button variant="outline" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Fold the area' : 'Open the area'}
        </Button>
        <Button variant="outline" onClick={() => setPinned(!pinned)}>
          {pinned ? 'Release the pin' : 'Hold the header'}
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        Expanded: {String(expanded)} · pinned: {String(pinned)} · last request from the header:{' '}
        {reason}
      </Text>
    </Stack>
  );
}
