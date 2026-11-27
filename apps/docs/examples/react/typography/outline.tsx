import { Stack } from '@slotted/react/stack';
import { Heading, HeadingLevel } from '@slotted/react/typography';

export default function TypographyOutline() {
  return (
    <Stack gap={2}>
      <Heading>Northwind</Heading>
      <HeadingLevel>
        <Heading>Operations</Heading>
        <HeadingLevel>
          <Heading>Fulfillment</Heading>
          <HeadingLevel>
            <Heading>Outbound</Heading>
            <HeadingLevel>
              <Heading>Dock 4</Heading>
              <HeadingLevel>
                <Heading>Late pickups</Heading>
              </HeadingLevel>
            </HeadingLevel>
          </HeadingLevel>
        </HeadingLevel>
      </HeadingLevel>
    </Stack>
  );
}
