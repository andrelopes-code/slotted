import { nestOutline } from '@slotted/core/outline';
import { Inline } from '@slotted/react/inline';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';
import { Heading, Text } from '@slotted/react/typography';

const sections = [
  { id: 'pin-receiving', label: 'Receiving', level: 2, body: 'Dock doors open at 06:00.' },
  { id: 'pin-putaway', label: 'Putaway', level: 2, body: 'Pallets are scanned before putaway.' },
  { id: 'pin-picking', label: 'Picking', level: 2, body: 'Pick paths follow the zone sequence.' },
  { id: 'pin-packing', label: 'Packing', level: 2, body: 'Each parcel is weighed at the bench.' },
  { id: 'pin-loading', label: 'Loading', level: 2, body: 'Carriers load in booking order.' },
  { id: 'pin-counts', label: 'Cycle counts', level: 2, body: 'Counts run on the quiet shift.' },
] as const;

const items = nestOutline(sections);

export default function TableOfContentsSticky() {
  return (
    <ScrollArea maxBlockSize="12rem">
      <Inline align="start" gap={6}>
        <TableOfContents items={items} label="Procedures" sticky />
        <Stack gap={8}>
          {sections.map((section) => (
            <Stack gap={1} key={section.id}>
              <Heading id={section.id} level={section.level}>
                {section.label}
              </Heading>
              <Text size="sm" tone="muted">
                {section.body}
              </Text>
            </Stack>
          ))}
        </Stack>
      </Inline>
    </ScrollArea>
  );
}
