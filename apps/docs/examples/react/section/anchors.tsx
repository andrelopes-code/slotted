import { Inline } from '@slotted/react/inline';
import { Link } from '@slotted/react/link';
import {
  Section,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionAnchorsExample() {
  return (
    <Stack gap={6}>
      <Inline gap={4}>
        <Link href="#receiving">Receiving</Link>
        <Link href="#put-away">Put-away</Link>
      </Inline>
      <Section id="receiving" level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Receiving</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">Inbound trucks are checked against the advance ship notice.</Text>
        </SectionBody>
      </Section>
      <Section id="put-away" level="3">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Put-away</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">Pallets move to the bin the system assigns.</Text>
        </SectionBody>
      </Section>
    </Stack>
  );
}
