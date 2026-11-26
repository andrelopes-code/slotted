import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldAlignment() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Freight</FieldLabel>
        <CurrencyField align="end" currency="USD" defaultValue={12.5} />
      </Field>
      <Field>
        <FieldLabel>Order total</FieldLabel>
        <CurrencyField align="end" currency="USD" defaultValue={1480} />
      </Field>
      <Field>
        <FieldLabel>Payment on account</FieldLabel>
        <CurrencyField align="start" currency="USD" defaultValue={1480} />
      </Field>
    </Stack>
  );
}
