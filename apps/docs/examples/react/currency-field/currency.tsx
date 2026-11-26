import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldCurrency() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Invoice total</FieldLabel>
        <CurrencyField currency="USD" defaultValue={1480} />
      </Field>
      <Field>
        <FieldLabel>Canadian subsidiary</FieldLabel>
        <CurrencyField currency="CAD" currencyDisplay="narrowSymbol" defaultValue={1480} />
      </Field>
      <Field>
        <FieldLabel>Wire fee, Osaka</FieldLabel>
        <CurrencyField currency="JPY" currencyDisplay="code" defaultValue={1480} />
      </Field>
      <Field>
        <FieldLabel>Deposit, Kuwait City</FieldLabel>
        <CurrencyField currency="KWD" currencyDisplay="name" defaultValue={1.5} />
      </Field>
      <Field>
        <FieldLabel>Order total, Berlin</FieldLabel>
        <CurrencyField currency="EUR" defaultValue={1480} locale="de-DE" />
      </Field>
    </Stack>
  );
}
