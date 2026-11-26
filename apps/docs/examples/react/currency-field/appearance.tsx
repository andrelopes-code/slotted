import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldAppearance() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Amount to collect</FieldLabel>
        <CurrencyField appearance="display" currency="USD" defaultValue={1480} />
      </Field>
      <Field>
        <FieldLabel>Refund due</FieldLabel>
        <CurrencyField appearance="display" currency="EUR" defaultValue={320} locale="de-DE" />
      </Field>
    </Stack>
  );
}
