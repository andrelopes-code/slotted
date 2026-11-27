import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function TypographyTruncate() {
  return (
    <Stack gap={3}>
      <Heading level={2} size="md" truncate>
        Hanseatic Supply: pallet 48213 held at the Rotterdam terminal pending customs release
      </Heading>
      <Text truncate>
        Supplier note: the carrier rescheduled the pickup to Thursday morning because of a strike at
        the port.
      </Text>
      <Text truncate={2}>
        Receiving note: forty cartons arrived with crushed corners, and the driver signed the
        delivery receipt with a damage remark after the dock supervisor photographed each pallet.
      </Text>
    </Stack>
  );
}
