import { ColorField, ColorPicker, ColorPickerDefaultsProvider } from '@slotted/react/color-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

const palette = ['#0F172A', '#DC2626', '#16A34A', '#2563EB'];

export default function ColorPickerDefaultsExample() {
  return (
    <ColorPickerDefaultsProvider format="hsl" presets={palette}>
      <Stack gap={5}>
        <Field>
          <FieldLabel>Report cover</FieldLabel>
          <ColorField defaultValue="#2563EB" />
        </Field>
        <ColorPicker defaultValue="#16A34A" />
      </Stack>
    </ColorPickerDefaultsProvider>
  );
}
