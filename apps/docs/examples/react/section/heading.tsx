import {
  Section,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionHeadingExample() {
  return (
    <Stack gap={6}>
      <Section heading="label" level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Delivery schedule</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">heading label: small capitals, for a screen made of sections.</Text>
        </SectionBody>
      </Section>
      <Section heading="title" level="3" size="lg">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Delivery schedule</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">heading title: mixed case, for a section that opens with text.</Text>
        </SectionBody>
      </Section>
    </Stack>
  );
}
