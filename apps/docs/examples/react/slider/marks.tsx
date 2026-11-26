import { Field, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

const SPEEDS = [
  { label: 'Economy', value: 0 },
  { label: 'Standard', value: 25 },
  { label: 'Priority', value: 50 },
  { label: 'Express', value: 75 },
  { label: 'Same day', value: 100 },
];

export default function SliderMarks() {
  return (
    <Stack gap={6}>
      <Field>
        <FieldLabel>Delivery speed</FieldLabel>
        <Slider defaultValue={25} marks={SPEEDS} step={25} valueLabel="none" />
      </Field>
      <Field>
        <FieldLabel>Reorder multiplier</FieldLabel>
        <Slider defaultValue={6} marks={[2, 4, 6, 8]} max={10} />
      </Field>
    </Stack>
  );
}
