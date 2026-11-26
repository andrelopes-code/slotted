import { CurrencyField, CurrencyFieldScrub } from '@slotted/react/currency-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldAdornments() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Subscription fee</FieldLabel>
        <CurrencyField
          currency="USD"
          currencyDisplay="none"
          defaultValue={49}
          min={0}
          start="$"
          end="per month"
        />
      </Field>
      <Field>
        <FieldLabel>Credit limit</FieldLabel>
        <CurrencyField
          currency="USD"
          currencyDisplay="none"
          defaultValue={2500}
          max={10000}
          min={0}
          step={50}
          start={<CurrencyFieldScrub>$</CurrencyFieldScrub>}
        />
      </Field>
      <Field>
        <FieldLabel>Reorder budget</FieldLabel>
        <CurrencyField
          currency="USD"
          currencyDisplay="none"
          defaultValue={12000}
          max={50000}
          min={0}
          step={100}
          start={<CurrencyFieldScrub sensitivity={4}>$</CurrencyFieldScrub>}
          end="per quarter"
        />
      </Field>
    </Stack>
  );
}
