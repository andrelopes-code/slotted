import { CurrencyField } from '@slotted/react/currency-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function CurrencyFieldRange() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Coupon value, blur</FieldLabel>
        <CurrencyField clamp="blur" currency="USD" defaultValue={0} max={100} min={0} />
        <FieldDescription>Type 15000, then leave: $150.00 returns to $100.00.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Coupon value, strict</FieldLabel>
        <CurrencyField clamp="strict" currency="USD" defaultValue={0} max={100} min={0} />
        <FieldDescription>Type 15000: the digit past $100.00 is refused.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Coupon value, none</FieldLabel>
        <CurrencyField clamp="none" currency="USD" defaultValue={0} max={100} min={0} />
        <FieldDescription>Type 15000: $150.00 stays and the control is invalid.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Credit note</FieldLabel>
        <CurrencyField currency="USD" defaultValue={-250} min={-1000} />
        <FieldDescription>Press - or + to set the sign.</FieldDescription>
      </Field>
    </Stack>
  );
}
