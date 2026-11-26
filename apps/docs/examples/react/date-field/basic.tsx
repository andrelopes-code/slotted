import { DateField } from '@slotted/react/date-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';

export default function DateFieldBasic() {
  return (
    <Field>
      <FieldLabel>Ship date</FieldLabel>
      <DateField locale="en-US" />
      <FieldDescription>
        Orders placed before 2 PM leave the warehouse the same day.
      </FieldDescription>
    </Field>
  );
}
