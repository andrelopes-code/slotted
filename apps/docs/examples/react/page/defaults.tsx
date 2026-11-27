import { Card, CardBody } from '@slotted/react/card';
import { Page, PageBody, PageDefaultsProvider } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function PageDefaultsExample() {
  return (
    <PageDefaultsProvider ground="surface" width="content">
      <Stack gap={6}>
        <Page landmark="none">
          <PageBody>
            <Card>
              <CardBody>
                <Text>Inherits surface and content.</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
        <Page landmark="none">
          <PageBody>
            <Card>
              <CardBody>
                <Text>Inherits the same two decisions.</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
        <Page ground="sunken" landmark="none" width="wide">
          <PageBody>
            <Card>
              <CardBody>
                <Text>States sunken and wide, which win.</Text>
              </CardBody>
            </Card>
          </PageBody>
        </Page>
      </Stack>
    </PageDefaultsProvider>
  );
}
