import { Field, FieldLabel } from '@slotted/react/field';
import { FieldGroup, FieldGroupContent, FieldGroupLegend } from '@slotted/react/field-group';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupProvision() {
  return (
    <FieldGroup size="sm" labelPlacement="side">
      <FieldGroupLegend>Pallet dimensions</FieldGroupLegend>
      <FieldGroupContent>
        <Field>
          <FieldLabel>Length, cm</FieldLabel>
          <TextField defaultValue="120" />
        </Field>
        <Field>
          <FieldLabel>Width, cm</FieldLabel>
          <TextField defaultValue="80" />
        </Field>
        <Field size="lg">
          <FieldLabel>Weight, kg</FieldLabel>
          <TextField defaultValue="640" />
        </Field>
      </FieldGroupContent>
    </FieldGroup>
  );
}
