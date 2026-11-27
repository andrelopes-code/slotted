import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';

export default function FormSummaryExample() {
  return (
    <Form
      messages={{ summaryTitle: 'Purchase order not sent' }}
      onSubmit={() => undefined}
      summaryDescription="Complete these fields. The order stays a draft until then."
    >
      <Field>
        <FieldLabel>Supplier</FieldLabel>
        <TextField name="supplier" required />
      </Field>
      <Field>
        <FieldLabel>Delivery warehouse</FieldLabel>
        <TextField name="warehouse" required />
      </Field>
      <FormActions>
        <Button type="submit">Send purchase order</Button>
      </FormActions>
    </Form>
  );
}
