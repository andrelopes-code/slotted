import { useRef, useState } from 'react';

import { Button } from '@slotted/react/button';
import {
  DetailPanel,
  DetailPanelBody,
  DetailPanelSection,
  DetailPanelTabs,
} from '@slotted/react/detail-panel';
import type { DetailPanelHandle } from '@slotted/react/detail-panel';
import { Inline } from '@slotted/react/inline';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderMarks,
  PageHeaderSubheading,
  PageHeaderTabs,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Tag } from '@slotted/react/tag';
import { Text } from '@slotted/react/typography';

export default function DetailPanelSectionsExample() {
  const [section, setSection] = useState<string | undefined>('lines');
  const [last, setLast] = useState('No request yet.');
  const handle = useRef<DetailPanelHandle>(null);

  return (
    <Stack gap={5}>
      <DetailPanel
        layout="tabs"
        onSectionChange={(next, request) => {
          const refused = request.reason === 'keyboard' && next === 'history';
          setLast(`${next ?? 'none'} requested by ${request.reason}${refused ? ', refused' : ''}.`);
          if (refused) request.cancel();
          else setSection(next);
        }}
        recordKey="SO-2026-01842"
        ref={handle}
        section={section}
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
          <PageHeaderTabs>
            <DetailPanelTabs label="Order sections" />
          </PageHeaderTabs>
        </PageHeader>
        <DetailPanelBody>
          <DetailPanelSection label="Lines" name="lines">
            <Text size="sm">Three lines, $4,280.00 in total.</Text>
          </DetailPanelSection>
          <DetailPanelSection label="Payments" name="payments">
            <Text size="sm">No payment registered. $4,280.00 is due on April 11, 2026.</Text>
          </DetailPanelSection>
          <DetailPanelSection label="History" name="history">
            <Text size="sm">Created by Marta Silva on March 12, 2026.</Text>
          </DetailPanelSection>
        </DetailPanelBody>
      </DetailPanel>
      <Inline gap={3}>
        <Button onClick={() => handle.current?.scrollToSection('payments')} variant="outline">
          Show payments
        </Button>
        <Text size="sm" tone="muted">
          {last}
        </Text>
      </Inline>
    </Stack>
  );
}
