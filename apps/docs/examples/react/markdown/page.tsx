import { parseMarkdown, prepareMarkdown } from '@slotted/core/markdown';
import { Container } from '@slotted/react/container';
import { Link } from '@slotted/react/link';
import { Markdown, MarkdownDefaultsProvider } from '@slotted/react/markdown';
import { Stack } from '@slotted/react/stack';
import { Heading } from '@slotted/react/typography';

const SOURCE = `## Booking the carrier

Confirm the pickup window with the carrier before the order is released.

### Documents

Attach the commercial invoice and the packing list.

## Pickup

The driver scans the pallet label at the dock door.

## Delivery

The carrier sends the proof of delivery within two business days.`;

const HEADINGS = prepareMarkdown(parseMarkdown(SOURCE), { idPrefix: 'runbook-' }).headings;

export default function MarkdownPage() {
  return (
    <Container size="measure">
      <Stack gap={4}>
        <Heading level={2} size="md">
          Carrier runbook
        </Heading>

        <nav aria-label="On this page">
          <Stack gap={2}>
            {HEADINGS.map((heading) => (
              <Link key={heading.id} href={`#${heading.id}`}>
                {heading.text}
              </Link>
            ))}
          </Stack>
        </nav>

        <MarkdownDefaultsProvider headingAnchors>
          <Markdown headingOffset={1} idPrefix="runbook-" size="md" source={SOURCE} />
        </MarkdownDefaultsProvider>
      </Stack>
    </Container>
  );
}
