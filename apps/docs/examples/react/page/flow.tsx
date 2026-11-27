import { Card, CardBody } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PageFlowExample() {
  return (
    <Stack gap={6}>
      <Page landmark="none" width="content">
        <PageBody flow="blocks">
          <Card>
            <CardBody>
              <Text>blocks: Receiving</Text>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Text>blocks: Putaway</Text>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Text>blocks: Picking</Text>
            </CardBody>
          </Card>
        </PageBody>
      </Page>
      <Page landmark="none" width="content">
        <PageBody flow="none">
          <Card>
            <CardBody>
              <Text>none: Receiving</Text>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Text>none: Putaway</Text>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <Text>none: Picking</Text>
            </CardBody>
          </Card>
        </PageBody>
      </Page>
    </Stack>
  );
}
