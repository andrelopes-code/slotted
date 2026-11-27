import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, type FormErrorFocus } from '@slotted/react/form';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormFocus() {
  const [errorFocus, setErrorFocus] = useState<FormErrorFocus>('summary');
  const [created, setCreated] = useState(false);

  return (
    <Stack gap={5}>
      <SegmentedControl
        aria-label="Focus after a failed submit"
        onValueChange={(value) => setErrorFocus(value as FormErrorFocus)}
        value={errorFocus}
      >
        <Segment value="summary">summary</Segment>
        <Segment value="control">control</Segment>
        <Segment value="none">none</Segment>
      </SegmentedControl>
      <Form errorFocus={errorFocus} onSubmit={() => setCreated(true)}>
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
