import { Badge } from '@slotted/react/badge';
import { Button } from '@slotted/react/button';
import {
  Section,
  SectionActions,
  SectionBody,
  SectionDescription,
  SectionEyebrow,
  SectionHeader,
  SectionHeading,
  SectionTags,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionAnatomyExample() {
  return (
    <Section divider id="order-items">
      <SectionHeader>
        <SectionTitle>
          <SectionEyebrow>36 lines</SectionEyebrow>
          <SectionHeading>Order items</SectionHeading>
          <SectionTags>
            <Badge size="sm" tone="warning">
              Pending
            </Badge>
          </SectionTags>
          <SectionDescription>Quantities follow the accepted quote.</SectionDescription>
        </SectionTitle>
        <SectionActions>
          <Button size="sm" variant="outline">
            Export
          </Button>
        </SectionActions>
      </SectionHeader>
      <SectionBody>
        <Stack gap={2}>
          <Text>Cordage, 12 mm: 400 m</Text>
          <Text>Shackles, galvanized: 120 units</Text>
          <Text>Pallet wrap, 500 mm: 48 rolls</Text>
        </Stack>
      </SectionBody>
    </Section>
  );
}
