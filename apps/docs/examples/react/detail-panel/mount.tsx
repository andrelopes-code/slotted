import { useState } from 'react';

import {
  DetailPanel,
  DetailPanelBody,
  DetailPanelSection,
  DetailPanelTabs,
} from '@slotted/react/detail-panel';
import { Field, FieldLabel } from '@slotted/react/field';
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
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Tag } from '@slotted/react/tag';
import { TextField } from '@slotted/react/text-field';

type Mount = 'active' | 'lazy' | 'eager';

export default function DetailPanelMountExample() {
  const [mount, setMount] = useState<Mount>('active');

  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Mount policy"
        onValueChange={(value) => setMount(value as Mount)}
        value={mount}
      >
        <Segment value="active">Active</Segment>
        <Segment value="lazy">Lazy</Segment>
        <Segment value="eager">Eager</Segment>
      </SegmentedControl>
      <DetailPanel layout="tabs" mount={mount} recordKey="SO-2026-01842">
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
          <DetailPanelSection label="Delivery" name="delivery">
            <Field>
              <FieldLabel>Delivery note</FieldLabel>
              <TextField defaultValue="Leave at dock 4" />
            </Field>
          </DetailPanelSection>
          <DetailPanelSection label="Billing" name="billing">
            <Field>
              <FieldLabel>Billing note</FieldLabel>
              <TextField defaultValue="Send the invoice to accounts payable" />
            </Field>
          </DetailPanelSection>
        </DetailPanelBody>
      </DetailPanel>
    </Stack>
  );
}
