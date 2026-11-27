import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function TypographyAlignAndCase() {
  return (
    <Stack gap={2}>
      <Text align="start">Shipped from Rotterdam</Text>
      <Text align="center">Customs cleared</Text>
      <Text align="end">Delivered to Hamburg</Text>
      <Text transform="uppercase">Paid in full</Text>
      <Text transform="capitalize">northwind logistics partner</Text>
      <Text transform="none">Net 30 terms</Text>
    </Stack>
  );
}
