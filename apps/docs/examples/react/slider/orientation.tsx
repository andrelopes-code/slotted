import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Slider } from '@slotted/react/slider';

export default function SliderOrientation() {
  return (
    <Inline gap={8}>
      <Field>
        <FieldLabel>Morning</FieldLabel>
        <Slider defaultValue={14} max={20} orientation="vertical" />
      </Field>
      <Field>
        <FieldLabel>Afternoon</FieldLabel>
        <Slider defaultValue={9} max={20} orientation="vertical" />
      </Field>
      <Field>
        <FieldLabel>Night</FieldLabel>
        <Slider defaultValue={4} max={20} orientation="vertical" />
      </Field>
    </Inline>
  );
}
