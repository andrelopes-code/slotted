import { Field, FieldLabel } from '@slotted/react/field';
import {
  FieldGroup,
  FieldGroupContent,
  FieldGroupDescription,
  FieldGroupLegend,
} from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupStates() {
  return (
    <Stack gap={6}>
      <FieldGroup disabled>
        <FieldGroupLegend>Automatic payout</FieldGroupLegend>
        <FieldGroupDescription>Available once a bank account is registered.</FieldGroupDescription>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Payout day</FieldLabel>
            <TextField defaultValue="5" />
          </Field>
          <Field>
            <FieldLabel>Minimum amount</FieldLabel>
            <TextField defaultValue="$250.00" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup readOnly>
        <FieldGroupLegend>Carrier account</FieldGroupLegend>
        <FieldGroupDescription>Set by the carrier contract.</FieldGroupDescription>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Account number</FieldLabel>
            <TextField defaultValue="CAR-48213" />
          </Field>
          <Field>
            <FieldLabel>Region</FieldLabel>
            <TextField defaultValue="US West" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
