import {
  Section,
  SectionBody,
  SectionDescription,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionLevelExample() {
  return (
    <Section>
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>Fleet</SectionHeading>
        </SectionTitle>
      </SectionHeader>
      <SectionBody>
        <Stack gap={6}>
          <Section>
            <SectionHeader>
              <SectionTitle>
                <SectionHeading>Heavy vehicles</SectionHeading>
              </SectionTitle>
            </SectionHeader>
            <SectionBody>
              <Section>
                <SectionHeader>
                  <SectionTitle>
                    <SectionHeading>Tractor units</SectionHeading>
                  </SectionTitle>
                </SectionHeader>
                <SectionBody>
                  <Text size="sm">Fourteen units, nine of them on long-haul routes.</Text>
                </SectionBody>
              </Section>
            </SectionBody>
          </Section>
          <Section level="4">
            <SectionHeader>
              <SectionTitle>
                <SectionHeading>Depot notes</SectionHeading>
                <SectionDescription>This heading states level 4.</SectionDescription>
              </SectionTitle>
            </SectionHeader>
            <SectionBody>
              <Text size="sm">Fuel is delivered to the Columbus depot on Mondays.</Text>
            </SectionBody>
          </Section>
        </Stack>
      </SectionBody>
    </Section>
  );
}
