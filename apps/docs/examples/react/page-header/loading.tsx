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
  PageHeaderProgress,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
  PageHeaderToggle,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';

export default function PageHeaderLoading() {
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  function handleLoad() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2500);
  }

  function handleRefresh() {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 2500);
  }

  return (
    <Stack gap={4}>
      <PageHeader loading={loading}>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
              <PageHeaderSubheading>Aurora Logistics LLC</PageHeaderSubheading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
        <PageHeaderArea>
          <PageHeaderContent>
            <PageHeaderDescription>
              Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
              September 24, 2026.
            </PageHeaderDescription>
          </PageHeaderContent>
        </PageHeaderArea>
        <PageHeaderControls>
          <PageHeaderToggle />
          <PageHeaderPin />
        </PageHeaderControls>
        <PageHeaderProgress loading={refreshing} />
      </PageHeader>
      <Inline gap={2}>
        <Button disabled={loading} onClick={handleLoad} variant="outline">
          Load the order
        </Button>
        <Button disabled={refreshing} onClick={handleRefresh} variant="outline">
          Refresh the order
        </Button>
      </Inline>
    </Stack>
  );
}
