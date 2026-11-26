import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

const ADJUSTMENT = { signDisplay: 'exceptZero', style: 'unit', unit: 'percent' } as const;
const DAYS = { style: 'unit', unit: 'day', unitDisplay: 'long' } as const;

export default function SliderOrigin() {
  return (
    <Stack gap={6}>
      <Field>
        <FieldLabel>Forecast adjustment</FieldLabel>
        <Slider
          defaultValue={5}
          format={ADJUSTMENT}
          marks={[
            { label: '-20%', value: -20 },
            { label: 'Baseline', value: 0 },
            { label: '+20%', value: 20 },
          ]}
          max={20}
          min={-20}
          origin={0}
        />
        <FieldDescription>The fill runs outward from the baseline.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Longest accepted lead time</FieldLabel>
        <Slider defaultValue={5} format={DAYS} max={14} min={1} origin="max" />
        <FieldDescription>The fill runs from the maximum down to the value.</FieldDescription>
      </Field>
    </Stack>
  );
}
