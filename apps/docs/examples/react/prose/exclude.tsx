import { Card, CardBody } from '@slotted/react/card';
import { Prose, ProseExclude } from '@slotted/react/prose';
import { Text } from '@slotted/react/typography';

export default function ProseExcludeExample() {
  return (
    <Prose>
      <p>Order 5120 shipped on Tuesday and is expected on Friday.</p>
      <ProseExclude>
        <Card>
          <CardBody>
            <Text>Carrier: Harbor Freight, tracking 7731-0042.</Text>
          </CardBody>
        </Card>
      </ProseExclude>
      <p>The customer was notified by email when the label was created.</p>
    </Prose>
  );
}
