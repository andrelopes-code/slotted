import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeFieldBasic() {
  return (
    <Field>
      <FieldLabel>Pickup slot</FieldLabel>
      <DateTimeField
        defaultValue={plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30))}
        locale="en-US"
      />
      <FieldDescription>The carrier arrives at this date and time.</FieldDescription>
    </Field>
  );
}
