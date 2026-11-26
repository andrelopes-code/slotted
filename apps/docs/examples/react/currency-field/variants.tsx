import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldVariants() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Freight</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1480} variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Handling</FieldLabel>
        <CurrencyField currency="USD" defaultValue={320} variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Insurance</FieldLabel>
        <CurrencyField currency="USD" defaultValue={95.5} variant="plain" />
      </Field>
    </Stack>
  );
}
