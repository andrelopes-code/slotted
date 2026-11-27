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

export default function PageGroundExample() {
  return (
    <Stack gap={6}>
      <Page ground="sunken" landmark="none">
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Sunken ground</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Open orders
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>38 orders wait for a carrier.</Text>
            </CardBody>
          </Card>
        </PageBody>
      </Page>
      <Page ground="surface" landmark="none">
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Surface ground</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Open orders
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>38 orders wait for a carrier.</Text>
            </CardBody>
          </Card>
        </PageBody>
      </Page>
    </Stack>
  );
}
