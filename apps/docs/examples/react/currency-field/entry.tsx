import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldEntry() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Freight, typed from the cent</FieldLabel>
        <CurrencyField currency="USD" defaultValue={0} entry="cents" />
        <FieldDescription>Type 1234 and the digits shift left: $12.34.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Quote, typed as text</FieldLabel>
        <CurrencyField currency="USD" defaultValue={480.5} entry="natural" />
        <FieldDescription>
          The separator is typed. Grouping follows each keystroke.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Quote, grouped on commit</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1250} entry="natural" formatOn="commit" />
        <FieldDescription>The text stays as typed until blur, Enter or a step.</FieldDescription>
      </Field>
    </Stack>
  );
}
