import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormSubmit() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <Form
      onSubmit={async (values) => {
        setSending(true);
        setSent(false);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setSending(false);
        if (values['reference'] === 'PO-2041') {
          return { reference: 'PO-2041 already exists. Use the next number.' };
        }
        setSent(true);
        return undefined;
      }}
    >
      <Field>
        <FieldLabel>Purchase order number</FieldLabel>
        <TextField defaultValue="PO-2041" name="reference" required />
      </Field>
      <Field>
        <FieldLabel>Supplier</FieldLabel>
        <TextField defaultValue="Meridian Packaging" name="supplier" required />
      </Field>
      <FormActions>
        <Button loading={sending} type="submit">
          Send to supplier
        </Button>
      </FormActions>
      {sent ? (
        <Text size="sm" tone="muted">
          Sent to Meridian Packaging.
        </Text>
      ) : null}
    </Form>
  );
}
