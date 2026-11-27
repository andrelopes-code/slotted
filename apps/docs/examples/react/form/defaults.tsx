import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, FormDefaultsProvider } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';

export default function FormDefaults() {
  return (
    <FormDefaultsProvider align="between" errorFocus="control" validate="blur">
      <Form onSubmit={() => undefined}>
        <Field>
          <FieldLabel>Supplier</FieldLabel>
          <TextField name="supplier" required />
        </Field>
        <Field>
          <FieldLabel>Contact email</FieldLabel>
          <TextField name="email" required type="email" />
        </Field>
        <FormActions>
          <Button tone="secondary" type="reset" variant="ghost">
            Clear form
          </Button>
          <Button type="submit">Create purchase order</Button>
        </FormActions>
      </Form>
    </FormDefaultsProvider>
  );
}
