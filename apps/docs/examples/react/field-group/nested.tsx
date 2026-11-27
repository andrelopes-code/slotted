import { Field, FieldLabel } from '@slotted/react/field';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupNested() {
  return (
    <FieldGroup kind="section" size="sm" required>
      <FieldGroupLegend>Supplier contract</FieldGroupLegend>
      <FieldGroupContent>
        <Field required>
          <FieldLabel>Supplier</FieldLabel>
          <TextField defaultValue="Harbor Provisions" />
        </Field>
        <FieldGroup necessity="none" orientation="horizontal">
          <FieldGroupLegend>Term</FieldGroupLegend>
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
      </FieldGroupContent>
    </FieldGroup>
  );
}
