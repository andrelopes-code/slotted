import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldAppearance() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Size sm</FieldLabel>
        <TimeField defaultValue={{ hour: 9, minute: 0, second: 0 }} size="sm" />
      </Field>
      <Field>
        <FieldLabel>Size md</FieldLabel>
        <TimeField defaultValue={{ hour: 9, minute: 0, second: 0 }} size="md" />
      </Field>
      <Field>
        <FieldLabel>Size lg</FieldLabel>
        <TimeField defaultValue={{ hour: 9, minute: 0, second: 0 }} size="lg" />
      </Field>
      <Field>
        <FieldLabel>Variant outline</FieldLabel>
        <TimeField defaultValue={{ hour: 17, minute: 30, second: 0 }} variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Variant subtle</FieldLabel>
        <TimeField defaultValue={{ hour: 17, minute: 30, second: 0 }} variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Variant plain</FieldLabel>
        <TimeField defaultValue={{ hour: 17, minute: 30, second: 0 }} variant="plain" />
      </Field>
    </Stack>
  );
}
