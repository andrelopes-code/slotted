import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldSteppers() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Price per case</FieldLabel>
        <CurrencyField currency="USD" defaultValue={25} min={0} step={0.5} stepper="stacked" />
      </Field>
      <Field>
        <FieldLabel>Deposit</FieldLabel>
        <CurrencyField
          currency="USD"
          defaultValue={25}
          max={100}
          min={0}
          step={5}
          stepper="split"
        />
      </Field>
      <Field>
        <FieldLabel>Invoice total</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1480} stepper="none" />
      </Field>
    </Stack>
  );
}
