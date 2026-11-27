import { AspectRatio } from '@slotted/react/aspect-ratio';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function PageFillExample() {
  return (
    <Stack gap={4}>
      <Text size="sm" tone="muted">
        fill
      </Text>
      <AspectRatio ratio="video">
        <Page fill landmark="none" scroll="self">
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>Receiving log</PageHeaderHeading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
            </PageHeaderTitleArea>
          </PageHeader>
          <PageBody>
            <Card>
              <CardHeader>
                <Heading level={2} size="md">
                  Dock 3
                </Heading>
              </CardHeader>
              <CardBody>
                <Text>Eleven pallets from Aurora Logistics.</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
      </AspectRatio>
      <Text size="sm" tone="muted">
        Without fill
      </Text>
      <AspectRatio ratio="video">
        <Page landmark="none" scroll="self">
          <PageHeader>
            <PageHeaderTitleArea>
              <PageHeaderTitleRow>
                <PageHeaderTitle>
                  <PageHeaderHeading>Receiving log</PageHeaderHeading>
                </PageHeaderTitle>
              </PageHeaderTitleRow>
            </PageHeaderTitleArea>
          </PageHeader>
          <PageBody>
            <Card>
              <CardHeader>
                <Heading level={2} size="md">
                  Dock 3
                </Heading>
              </CardHeader>
              <CardBody>
                <Text>Eleven pallets from Aurora Logistics.</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
      </AspectRatio>
    </Stack>
  );
}
