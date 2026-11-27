import { Field, FieldLabel } from '@slotted/react/field';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Radio, RadioGroup } from '@slotted/react/radio-group';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupKinds() {
  return (
    <Stack gap={6}>
      <FieldGroup required>
        <FieldGroupLegend>Delivery speed</FieldGroupLegend>
        <FieldGroupContent>
          <RadioGroup name="delivery" defaultValue="standard">
            <Radio value="standard">Standard, 3 to 5 business days</Radio>
            <Radio value="express">Express, next business day</Radio>
          </RadioGroup>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup kind="section" required>
        <FieldGroupLegend>Billing contact</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <TextField defaultValue="Dana Whitfield" />
          </Field>
          <Field>
            <FieldLabel>Email</FieldLabel>
            <TextField type="email" defaultValue="billing@northwind.example" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
