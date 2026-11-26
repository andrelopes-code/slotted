import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldSizes() {
  return (
    <Stack gap={4}>
      <CurrencyField aria-label="Unit price" currency="USD" defaultValue={89.9} size="sm" />
      <CurrencyField aria-label="Order total" currency="USD" defaultValue={1480} size="md" />
      <CurrencyField aria-label="Annual contract" currency="USD" defaultValue={24900} size="lg" />
      <Field size="sm">
        <FieldLabel>Handling fee</FieldLabel>
        <CurrencyField currency="USD" defaultValue={12} />
      </Field>
    </Stack>
  );
}
