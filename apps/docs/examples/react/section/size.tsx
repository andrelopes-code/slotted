import {
  Section,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionSizeExample() {
  return (
    <Stack gap={6}>
      <Section level="3" size="sm">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Cycle counts</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">size sm: next count on March 3.</Text>
        </SectionBody>
      </Section>
      <Section level="3" size="md">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Reorder points</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">size md: 212 products below their point.</Text>
        </SectionBody>
      </Section>
      <Section level="3" size="lg">
        <SectionHeader>
          <SectionTitle>
            <SectionHeading>Carrier scorecards</SectionHeading>
          </SectionTitle>
        </SectionHeader>
        <SectionBody>
          <Text size="sm">size lg: 94% of pickups on time this quarter.</Text>
        </SectionBody>
      </Section>
    </Stack>
  );
}
