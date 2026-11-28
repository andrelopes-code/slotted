import { ColorField } from '@slotted/react/color-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';

const brand = ['#0F172A', '#DC2626', '#16A34A', '#2563EB'];

export default function ColorPickerFieldExample() {
  return (
    <Field>
      <FieldLabel>Accent color</FieldLabel>
      <ColorField defaultValue="#2563EB" presets={brand} />
      <FieldDescription>Used for links and buttons in the Northwind storefront.</FieldDescription>
    </Field>
  );
}
