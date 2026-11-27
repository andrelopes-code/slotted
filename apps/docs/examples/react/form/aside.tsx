import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Form, FormActions, FormAside } from '@slotted/react/form';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';
import { Heading, Text } from '@slotted/react/typography';

export default function FormAsideExample() {
  return (
    <Form onSubmit={() => undefined}>
      <Field>
        <FieldLabel>Supplier</FieldLabel>
        <TextField defaultValue="Meridian Packaging" name="supplier" required />
      </Field>
      <Field>
        <FieldLabel>Pallets</FieldLabel>
        <TextField defaultValue="12" inputMode="numeric" name="pallets" required />
      </Field>
      <FormAside>
        <Stack gap={2}>
          <Heading level={3} size="sm">
            Order summary
          </Heading>
          <Text size="sm">12 pallets of cartons from Meridian Packaging</Text>
          <Text size="sm">Delivery to Rotterdam on Tuesday</Text>
          <Text size="sm" weight="semibold">
            Total 4,860.00 USD
          </Text>
        </Stack>
      </FormAside>
      <FormActions>
        <Button type="submit">Create purchase order</Button>
      </FormActions>
    </Form>
  );
}
