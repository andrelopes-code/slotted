import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormGuard() {
  const [saved, setSaved] = useState(false);

  return (
    <Form guardUnsaved onSubmit={() => setSaved(true)}>
      <Field>
        <FieldLabel>Delivery note</FieldLabel>
        <TextField name="note" />
      </Field>
      <FormActions>
        <Button type="submit">Save note</Button>
      </FormActions>
      {saved ? (
        <Text size="sm" tone="muted">
          Note saved.
        </Text>
      ) : null}
    </Form>
  );
}
