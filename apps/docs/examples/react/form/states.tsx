import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FormStates() {
  return (
    <Stack gap={8}>
      <Form loading>
        <Field>
          <FieldLabel>Supplier</FieldLabel>
          <TextField defaultValue="Meridian Packaging" name="supplier" />
        </Field>
        <FormActions>
          <Button loading type="submit">
            Send to supplier
          </Button>
        </FormActions>
      </Form>
      <Form disabled>
        <Field disabled>
          <FieldLabel>Carrier</FieldLabel>
          <TextField defaultValue="Harbor Freight Lines" name="carrier" />
        </Field>
        <FormActions>
          <Button disabled type="submit">
            Book carrier
          </Button>
        </FormActions>
      </Form>
    </Stack>
  );
}
