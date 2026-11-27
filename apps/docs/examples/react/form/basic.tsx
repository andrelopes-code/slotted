import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormBasic() {
  const [created, setCreated] = useState(false);

  return (
    <Form onSubmit={() => setCreated(true)}>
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
      {created ? (
        <Text size="sm" tone="muted">
          Purchase order PO-2041 created.
        </Text>
      ) : null}
    </Form>
  );
}
