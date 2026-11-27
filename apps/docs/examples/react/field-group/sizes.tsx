import { Field, FieldLabel } from '@slotted/react/field';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupSizes() {
  return (
    <Stack gap={6}>
      <FieldGroup size="sm" required>
        <FieldGroupLegend>Carrier account, small</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Account number</FieldLabel>
            <TextField defaultValue="CAR-48213" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup size="md" required>
        <FieldGroupLegend>Carrier account, medium</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Account number</FieldLabel>
            <TextField defaultValue="CAR-48213" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup size="lg" required>
        <FieldGroupLegend>Carrier account, large</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Account number</FieldLabel>
            <TextField defaultValue="CAR-48213" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
