import { Button } from '@slotted/react/button';
import {
  Section,
  SectionActions,
  SectionBody,
  SectionDescription,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Text } from '@slotted/react/typography';

export default function SectionBasicExample() {
  return (
    <Section>
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>Shipping</SectionHeading>
          <SectionDescription>Carrier and delivery window for PO-4821.</SectionDescription>
        </SectionTitle>
        <SectionActions>
          <Button size="sm" variant="outline">
            Edit
          </Button>
        </SectionActions>
      </SectionHeader>
      <SectionBody>
        <Text>
          Northwind Freight picks up on Tuesday and delivers to the Reno warehouse by Friday.
        </Text>
      </SectionBody>
    </Section>
  );
}
