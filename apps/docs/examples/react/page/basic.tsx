import { Button } from '@slotted/react/button';
import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Page, PageBody, PageFooter } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderSubheading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Heading, Text } from '@slotted/react/typography';

export default function PageBasicExample() {
  return (
    <Page
      landmark="none"
      footer={
        <PageFooter>
          <Button variant="outline">Reject</Button>
          <Button tone="accent">Approve</Button>
        </PageFooter>
      }
    >
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Purchase order PO-2026-004521</PageHeaderHeading>
              <PageHeaderSubheading>Aurora Logistics LLC</PageHeaderSubheading>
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
            <Text>Expected on September 24, 2026 at the Reno warehouse.</Text>
          </CardBody>
        </Card>
        <Card>
          <CardHeader>
            <Heading level={2} size="md">
              Payment
            </Heading>
          </CardHeader>
          <CardBody>
            <Text>Due 45 days after the invoice, in US dollars.</Text>
          </CardBody>
        </Card>
      </PageBody>
    </Page>
  );
}
