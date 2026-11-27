import { Field, FieldLabel } from '@slotted/react/field';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

export default function TimePickerBasic() {
  return (
    <Field>
      <FieldLabel>Pickup time</FieldLabel>
      <TimePicker defaultValue={plainTime(14, 30)} referenceTime={plainTime(10, 20)} />
    </Field>
  );
}
