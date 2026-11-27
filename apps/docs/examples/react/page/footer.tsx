import { useState } from 'react';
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
import { Switch } from '@slotted/react/switch';
import { Heading, Text } from '@slotted/react/typography';

export default function PageFooterExample() {
  const [dirty, setDirty] = useState(true);

  return (
    <Page
      landmark="none"
      messages={{ footer: 'Order actions' }}
      footer={
        dirty ? (
          <PageFooter>
            <Button variant="ghost" onClick={() => setDirty(false)}>
              Discard
            </Button>
            <Button tone="accent" onClick={() => setDirty(false)}>
              Save changes
            </Button>
          </PageFooter>
        ) : undefined
      }
    >
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Shipping address</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>
      <PageBody>
        <Card>
          <CardHeader>
            <Heading level={2} size="md">
              Warehouse dock
            </Heading>
          </CardHeader>
          <CardBody>
            <Text>Dock 3, 1200 Industrial Way, Reno.</Text>
          </CardBody>
        </Card>
        <Switch checked={dirty} onCheckedChange={setDirty}>
          Unsaved changes
        </Switch>
      </PageBody>
    </Page>
  );
}
