import { ColorField } from '@slotted/react/color-picker';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';

export default function ColorPickerFieldStatesExample() {
  return (
    <Stack gap={5}>
      <Field invalid required>
        <FieldLabel>Brand color</FieldLabel>
        <ColorField defaultValue="#DC2626" />
        <FieldError>The brand color must reach AA contrast on white.</FieldError>
      </Field>
      <Field readOnly>
        <FieldLabel>Invoice accent</FieldLabel>
        <ColorField defaultValue="#0F172A" />
        <FieldDescription>Set by the finance template.</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel>Warehouse label</FieldLabel>
        <ColorField defaultValue="#16A34A" />
        <FieldDescription>Only a warehouse manager can change it.</FieldDescription>
      </Field>
    </Stack>
  );
}
