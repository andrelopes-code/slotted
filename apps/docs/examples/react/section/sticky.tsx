import { Button } from '@slotted/react/button';
import {
  Section,
  SectionActions,
  SectionBody,
  SectionHeader,
  SectionHeading,
  SectionTitle,
} from '@slotted/react/section';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const LINES = [
  'Cordage, 12 mm: 400 m',
  'Shackles, galvanized: 120 units',
  'Pallet wrap, 500 mm: 48 rolls',
  'Strapping, 16 mm: 30 coils',
  'Corner boards: 600 units',
  'Safety gloves, size L: 240 pairs',
  'Barcode labels, 100 mm: 80 rolls',
  'Stretch hoods: 150 units',
  'Dock bumpers: 16 units',
  'Forklift batteries, 48 V: 4 units',
  'Reflective vests: 90 units',
  'Fire extinguishers, 6 kg: 12 units',
] as const;

export default function SectionStickyExample() {
  return (
    <Section sticky>
      <SectionHeader>
        <SectionTitle>
          <SectionHeading>Purchase lines</SectionHeading>
        </SectionTitle>
        <SectionActions>
          <Button size="sm" variant="outline">
            Export
          </Button>
        </SectionActions>
      </SectionHeader>
      <SectionBody>
        <Stack gap={3}>
          {LINES.map((line) => (
            <Text key={line}>{line}</Text>
          ))}
        </Stack>
      </SectionBody>
    </Section>
  );
}
