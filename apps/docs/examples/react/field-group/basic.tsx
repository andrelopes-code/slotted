import { Field, FieldLabel } from '@slotted/react/field';
import {
  FieldGroup,
  FieldGroupContent,
  FieldGroupDescription,
  FieldGroupLegend,
} from '@slotted/react/field-group';
import { TextField } from '@slotted/react/text-field';

export default function FieldGroupBasic() {
  return (
    <FieldGroup>
      <FieldGroupLegend>Shipping address</FieldGroupLegend>
      <FieldGroupDescription>Where the carrier delivers the order.</FieldGroupDescription>
      <FieldGroupContent>
        <Field>
          <FieldLabel>Street</FieldLabel>
          <TextField defaultValue="1200 Harbor Way" />
        </Field>
        <Field>
          <FieldLabel>City</FieldLabel>
          <TextField defaultValue="Seattle" />
        </Field>
        <Field>
          <FieldLabel>ZIP code</FieldLabel>
          <TextField defaultValue="98101" />
        </Field>
      </FieldGroupContent>
    </FieldGroup>
  );
}
