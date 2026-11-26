import { Field, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

export default function SliderValueLabel() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>On drag and focus</FieldLabel>
        <Slider defaultValue={40} valueLabel="auto" />
      </Field>
      <Field>
        <FieldLabel>Always shown</FieldLabel>
        <Slider defaultValue={40} valueLabel="always" />
      </Field>
      <Field>
        <FieldLabel>Hidden</FieldLabel>
        <Slider defaultValue={40} valueLabel="none" />
      </Field>
    </Stack>
  );
}
