import { Field, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

const USD = { currency: 'USD', maximumFractionDigits: 0, style: 'currency' } as const;
const EUR = { currency: 'EUR', style: 'currency' } as const;
const WEIGHT = { style: 'unit', unit: 'kilogram' } as const;

export default function SliderFormat() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Unit price</FieldLabel>
        <Slider defaultValue={1480} format={USD} max={4000} step={20} />
      </Field>
      <Field>
        <FieldLabel>Gross margin</FieldLabel>
        <Slider defaultValue={0.34} format={{ style: 'percent' }} max={1} step={0.01} />
      </Field>
      <Field>
        <FieldLabel>Pallet weight</FieldLabel>
        <Slider defaultValue={640} format={WEIGHT} max={1200} step={10} />
      </Field>
      <Field>
        <FieldLabel>Unit price in euros, German format</FieldLabel>
        <Slider defaultValue={1480} format={EUR} locale="de-DE" max={4000} step={20} />
      </Field>
    </Stack>
  );
}
