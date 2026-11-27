import {
  Section,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionSeparationExample() {
  return (
    <Stack gap={6}>
      <Section level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Receiving</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">Space only: 18 inbound trucks today.</Text>
        </SectionBody>
      </Section>
      <Section divider level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Put-away</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">A divider under the header: 640 pallets waiting.</Text>
        </SectionBody>
      </Section>
      <Section ground="surface" level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Picking</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">A surface: 2,310 lines released to the floor.</Text>
        </SectionBody>
      </Section>
    </Stack>
  );
}
