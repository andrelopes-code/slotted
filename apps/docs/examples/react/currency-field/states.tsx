import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldStates() {
  return (
    <Stack gap={4}>
      <Field invalid>
        <FieldLabel>Credit note</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1800} />
        <FieldError>The credit note exceeds the invoice total.</FieldError>
      </Field>
      <Field readOnly>
        <FieldLabel>Invoiced total</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1480} />
        <FieldDescription>Locked after the invoice is issued.</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel>Paid on account</FieldLabel>
        <CurrencyField currency="USD" defaultValue={320} />
        <FieldDescription>Applied by the bank import.</FieldDescription>
      </Field>
    </Stack>
  );
}
