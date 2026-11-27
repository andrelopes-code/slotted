import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, type FormValidate } from '@slotted/react/form';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormValidation() {
  const [validate, setValidate] = useState<FormValidate>('submit');
  const [created, setCreated] = useState(false);

  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Validation policy"
        onValueChange={(value) => setValidate(value as FormValidate)}
        value={validate}
      >
        <Segment value="submit">submit</Segment>
        <Segment value="blur">blur</Segment>
        <Segment value="change">change</Segment>
        <Segment value="none">none</Segment>
      </SegmentedControl>
      <Form validate={validate} onSubmit={() => setCreated(true)}>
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
    </Stack>
  );
}
