import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';

export default function CurrencyFieldBasic() {
  return (
    <Field>
      <FieldLabel>Order total</FieldLabel>
      <CurrencyField currency="USD" defaultValue={1480} min={0} />
      <FieldDescription>Type digits only. The separator is never typed.</FieldDescription>
    </Field>
  );
}
