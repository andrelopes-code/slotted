import { nestOutline } from '@slotted/core/outline';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';
import { Heading, HeadingLevel, Text } from '@slotted/react/typography';

const sections = [
  {
    id: 'returns-window',
    label: 'Return window',
    level: 2,
    body: 'An order can be returned within 30 days of delivery.',
  },
  {
    id: 'returns-condition',
    label: 'Condition of the goods',
    level: 3,
    body: 'Goods come back unused and in the original packaging.',
  },
  {
    id: 'returns-refunds',
    label: 'Refunds',
    level: 2,
    body: 'A refund goes to the payment method used for the order.',
  },
  {
    id: 'returns-timing',
    label: 'Refund timing',
    level: 3,
    body: 'The refund posts within 5 business days after the warehouse receives the goods.',
  },
  {
    id: 'returns-exceptions',
    label: 'Exceptions',
    level: 2,
    body: 'Perishable goods and made-to-order items cannot be returned.',
  },
] as const;

const items = nestOutline(sections);

export default function TableOfContentsBasic() {
  return (
    <Stack gap={4}>
      <TableOfContents items={items} label="On this page" />
      <ScrollArea maxBlockSize="10rem">
        <HeadingLevel>
          <Stack gap={5}>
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
        </HeadingLevel>
      </ScrollArea>
    </Stack>
  );
}
