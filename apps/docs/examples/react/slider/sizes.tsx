import { Field, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

export default function SliderSizes() {
  return (
    <Stack gap={5}>
      <Field size="sm">
        <FieldLabel>Pickers on shift</FieldLabel>
        <Slider defaultValue={12} max={40} />
      </Field>
      <Field size="md">
        <FieldLabel>Packing stations open</FieldLabel>
        <Slider defaultValue={8} max={20} />
      </Field>
      <Field size="lg">
        <FieldLabel>Dock doors in use</FieldLabel>
        <Slider defaultValue={5} max={12} />
      </Field>
    </Stack>
  );
}
