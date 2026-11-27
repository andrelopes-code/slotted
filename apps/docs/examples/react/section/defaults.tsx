import {
  Section,
  SectionBody,
  SectionDefaultsProvider,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SectionDefaultsExample() {
  return (
    <SectionDefaultsProvider divider size="sm">
      <Stack gap={6}>
        <Section level="3">
          <SectionHeader>
            <SectionTitle>
              <SectionHeading>Billing address</SectionHeading>
            </SectionTitle>
          </SectionHeader>
          <SectionBody>
            <Text size="sm">Northwind Traders, 402 Maple Street, Seattle.</Text>
          </SectionBody>
        </Section>
        <Section level="3">
          <SectionHeader>
            <SectionTitle>
              <SectionHeading>Payment terms</SectionHeading>
            </SectionTitle>
          </SectionHeader>
          <SectionBody>
            <Text size="sm">Net 30 from the invoice date.</Text>
          </SectionBody>
        </Section>
        <Section divider={false} level="3">
          <SectionHeader>
            <SectionTitle>
              <SectionHeading>Notes</SectionHeading>
            </SectionTitle>
          </SectionHeader>
          <SectionBody>
            <Text size="sm">This section states divider false and keeps it.</Text>
          </SectionBody>
        </Section>
      </Stack>
    </SectionDefaultsProvider>
  );
}
