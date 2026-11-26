import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';

export default function TagsInputField() {
  return (
    <Stack gap={5}>
      <Field required>
        <FieldLabel>To</FieldLabel>
        <TagsInput
          defaultValue={['ana.pereira@northwind.example']}
          name="to"
          placeholder="Add a recipient"
          type="email"
        />
        <FieldDescription>Everyone who should see this message.</FieldDescription>
      </Field>
      <Field invalid required>
        <FieldLabel>Approvers</FieldLabel>
        <TagsInput name="approvers" placeholder="Add an approver" type="email" />
        <FieldError>Name at least one approver.</FieldError>
      </Field>
    </Stack>
  );
}
