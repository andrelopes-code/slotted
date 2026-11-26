import { Field, FieldLabel } from '@slotted/react/field';
import { Slider, SliderDefaultsProvider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

export default function SliderDefaults() {
  return (
    <SliderDefaultsProvider valueLabel="always">
      <Stack gap={5}>
        <Field>
          <FieldLabel>Reorder point</FieldLabel>
          <Slider defaultValue={120} max={500} step={10} />
        </Field>
        <Field>
          <FieldLabel>Safety stock</FieldLabel>
          <Slider defaultValue={45} max={200} />
        </Field>
        <Field>
          <FieldLabel>Supplier lead time, in days</FieldLabel>
          <Slider defaultValue={9} max={30} valueLabel="auto" />
        </Field>
      </Stack>
    </SliderDefaultsProvider>
  );
}
