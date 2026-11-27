import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldError, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, type FormErrors } from '@slotted/react/form';
import { TextField } from '@slotted/react/text-field';
import { Text } from '@slotted/react/typography';

export default function FormErrorsExample() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [created, setCreated] = useState(false);

  return (
    <Form
      errors={errors}
      onErrorsChange={setErrors}
      onSubmit={(values) => {
        if (Number(values['quantity']) > 500) {
          return { quantity: 'Only 500 units of WH-4412 are in stock at Rotterdam.' };
        }
        setCreated(true);
        return undefined;
      }}
    >
      <Field>
        <FieldLabel>Product</FieldLabel>
        <TextField defaultValue="WH-4412 Pallet wrap" name="product" readOnly />
      </Field>
      <Field invalid={errors['quantity'] === undefined ? undefined : true}>
        <FieldLabel>Quantity</FieldLabel>
        <TextField defaultValue="800" inputMode="numeric" name="quantity" />
        <FieldError>{errors['quantity']?.[0]}</FieldError>
      </Field>
      <FormActions>
        <Button type="submit">Reserve stock</Button>
      </FormActions>
      {created ? (
        <Text size="sm" tone="muted">
          Stock reserved.
        </Text>
      ) : null}
    </Form>
  );
}
