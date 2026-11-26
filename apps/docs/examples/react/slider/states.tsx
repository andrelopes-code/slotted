import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

export default function SliderStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Safety stock</FieldLabel>
        <Slider defaultValue={62} />
      </Field>
      <Field>
        <FieldLabel>Refill buffer</FieldLabel>
        <Slider defaultValue={92} invalid />
        <FieldDescription>Above the 90% ceiling.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Minimum order, set by policy</FieldLabel>
        <Slider defaultValue={30} readOnly />
      </Field>
      <Field>
        <FieldLabel>Hold limit, locked</FieldLabel>
        <Slider defaultValue={30} disabled />
      </Field>
    </Stack>
  );
}
