import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function FullscreenLayoutExample() {
  return (
    <Fullscreen mode="layout">
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Supply agreement
            </Heading>
            <FullscreenTrigger />
          </Inline>
        </CardHeader>
        <CardBody>
          <Stack gap={3}>
            <Text>
              4.1 Delivery. Meridian Packaging delivers pallets to the Rotterdam warehouse every
              Tuesday and Friday before 14:00.
            </Text>
            <Text>
              4.2 Payment. Northwind settles each invoice 30 days after the delivery date.
            </Text>
            <Text>4.3 Returns. Damaged pallets are collected within 5 working days.</Text>
          </Stack>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
