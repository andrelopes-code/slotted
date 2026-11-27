import { Card, CardBody } from '@slotted/react/card';
import { Page, PageBody, usePageSizeClass } from '@slotted/react/page';
import { Text } from '@slotted/react/typography';

function SizeClassReadout() {
  const sizeClass = usePageSizeClass();

  return <Text>Size class of this page: {sizeClass}</Text>;
}

export default function PageSizeClassExample() {
  return (
    <Page landmark="none" width="content">
      <PageBody>
        <Card>
          <CardBody>
            <SizeClassReadout />
          </CardBody>
        </Card>
      </PageBody>
    </Page>
  );
}
