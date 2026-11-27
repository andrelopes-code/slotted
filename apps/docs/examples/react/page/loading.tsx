import { useState } from 'react';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Skeleton, SkeletonRegion } from '@slotted/react/skeleton';
import { Stack } from '@slotted/react/stack';
import { Switch } from '@slotted/react/switch';
import { Heading, Text } from '@slotted/react/typography';

export default function PageLoadingExample() {
  const [loading, setLoading] = useState(true);

  return (
    <Page landmark="none" loading={loading}>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <PageBody>
        <Card>
          <CardHeader>
            <Heading level={2} size="md">
              Delivery
            </Heading>
          </CardHeader>
          <CardBody>
            {loading ? (
              <SkeletonRegion messages={{ label: 'Loading the delivery' }}>
                <Stack gap={2}>
                  <Skeleton inlineSize="16rem" />
                  <Skeleton inlineSize="10rem" />
                </Stack>
              </SkeletonRegion>
            ) : (
              <Text>Expected on September 24, 2026 at the Reno warehouse.</Text>
            )}
          </CardBody>
        </Card>
        <Switch checked={loading} onCheckedChange={setLoading}>
          Loading
        </Switch>
      </PageBody>
    </Page>
  );
}
