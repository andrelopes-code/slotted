import { AspectRatio } from '@slotted/react/aspect-ratio';
import { Button } from '@slotted/react/button';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Page, PageBody, PageFooter } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Heading, Text } from '@slotted/react/typography';

export default function PageScrollExample() {
  return (
    <AspectRatio ratio="video">
      <Page
        landmark="none"
        scroll="self"
        footer={
          <PageFooter>
            <Button tone="accent">Close shift</Button>
          </PageFooter>
        }
      >
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Reno warehouse shift</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>
        <PageBody>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Receiving
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>Eleven pallets arrived at dock 3 from Aurora Logistics.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Putaway
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>Reserve racks A-12 to A-18 are assigned to the pallets.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Picking
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>Four orders for the Reno route wait for a picker.</Text>
            </CardBody>
          </Card>
          <Card>
            <CardHeader>
              <Heading level={2} size="md">
                Shipping
              </Heading>
            </CardHeader>
            <CardBody>
              <Text>The carrier collects the Reno route at 16:30.</Text>
            </CardBody>
          </Card>
        </PageBody>
      </Page>
    </AspectRatio>
  );
}
