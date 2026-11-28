import { ColorField } from '@slotted/react/color-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function ColorPickerSizesExample() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Chart line (sm)</FieldLabel>
        <ColorField defaultValue="#2563EB" size="sm" />
      </Field>
      <Field>
        <FieldLabel>Chart bar (md)</FieldLabel>
        <ColorField defaultValue="#16A34A" size="md" />
      </Field>
      <Field>
        <FieldLabel>Chart area (lg)</FieldLabel>
        <ColorField defaultValue="#F59E0B" size="lg" />
      </Field>
      <Field>
        <FieldLabel>Chart grid (subtle)</FieldLabel>
        <ColorField defaultValue="#94A3B8" variant="subtle" />
      </Field>
    </Stack>
  );
}
