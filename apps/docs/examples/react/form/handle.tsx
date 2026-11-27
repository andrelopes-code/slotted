import { useRef } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, type FormHandle } from '@slotted/react/form';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FormHandleExample() {
  const handle = useRef<FormHandle>(null);

  return (
    <Stack gap={5}>
      <Form handle={handle} onSubmit={() => undefined}>
        <Field>
          <FieldLabel>Supplier</FieldLabel>
          <TextField name="supplier" required />
        </Field>
        <Field>
          <FieldLabel>Contact email</FieldLabel>
          <TextField name="email" required type="email" />
        </Field>
        <FormActions>
          <Button type="submit">Create purchase order</Button>
        </FormActions>
      </Form>
      <Inline gap={3}>
        <Button onClick={() => handle.current?.validate()} variant="outline">
          Check fields
        </Button>
        <Button onClick={() => handle.current?.focusFirstError()} variant="outline">
          Go to first error
        </Button>
        <Button onClick={() => handle.current?.reset()} tone="secondary" variant="ghost">
          Reset
        </Button>
      </Inline>
    </Stack>
  );
}
