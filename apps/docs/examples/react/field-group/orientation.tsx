import { Field, FieldLabel } from '@slotted/react/field';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { Stack } from '@slotted/react/stack';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupOrientation() {
  return (
    <Stack gap={6}>
      <FieldGroup>
        <FieldGroupLegend>Pickup contact</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Name</FieldLabel>
            <TextField defaultValue="Marcus Bell" />
          </Field>
          <Field>
            <FieldLabel>Phone</FieldLabel>
            <TextField type="tel" defaultValue="206 555 0142" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>

      <FieldGroup orientation="horizontal">
        <FieldGroupLegend>Contract term</FieldGroupLegend>
        <FieldGroupContent>
          <Field>
            <FieldLabel>Start</FieldLabel>
            <TextField type="date" defaultValue="2026-03-01" />
          </Field>
          <Field>
            <FieldLabel>End</FieldLabel>
            <TextField type="date" defaultValue="2027-02-28" />
          </Field>
        </FieldGroupContent>
      </FieldGroup>
    </Stack>
  );
}
