import { useRef } from 'react';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { TableOfContents } from '@slotted/react/table-of-contents';
import { Heading, HeadingLevel, Text } from '@slotted/react/typography';

export default function TableOfContentsSource() {
  const article = useRef<HTMLDivElement>(null);

  return (
    <Stack gap={4}>
      <TableOfContents
        exclude="[data-toc-ignore]"
        label="In this agreement"
        levels={[2, 3]}
        source={article}
      />
      <ScrollArea maxBlockSize="10rem">
        <div ref={article}>
          <HeadingLevel>
            <Stack gap={5}>
              <Stack gap={1}>
                <Heading level={2}>Pickup windows</Heading>
                <Text size="sm" tone="muted">
                  Carriers collect between 08:00 and 18:00 on business days.
                </Text>
              </Stack>
              <Stack gap={1}>
                <Heading level={3}>Missed pickups</Heading>
                <Text size="sm" tone="muted">
                  A missed pickup is rescheduled within one business day.
                </Text>
              </Stack>
              <Stack gap={1}>
                <Heading level={2}>Liability</Heading>
                <Text size="sm" tone="muted">
                  The carrier is liable from pickup until the consignee signs.
                </Text>
              </Stack>
              <Stack gap={1}>
                <Heading level={3}>Damaged shipments</Heading>
                <Text size="sm" tone="muted">
                  Damage is reported on the delivery note within 48 hours.
                </Text>
              </Stack>
              <Stack gap={1}>
                <Heading data-toc-ignore level={2}>
                  Related agreements
                </Heading>
                <Text size="sm" tone="muted">
                  This heading is left out of the list by the exclude selector.
                </Text>
              </Stack>
            </Stack>
          </HeadingLevel>
        </div>
      </ScrollArea>
    </Stack>
  );
}
