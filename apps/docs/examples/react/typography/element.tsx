import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyElement() {
  return (
    <Stack gap={2}>
      <Text render={(props) => <p {...props} />}>
        Invoices are issued on the first working day of each month.
      </Text>
      <Text render={(props) => <time {...props} dateTime="2026-03-02" />} tone="muted">
        March 2, 2026
      </Text>
    </Stack>
  );
}
