import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const RESERVATION = {
  start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
  end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
};

export default function DateTimeRangePickerBasic() {
  return (
    <Field>
      <FieldLabel>Trailer reservation</FieldLabel>
      <DateTimeRangePicker
        defaultValue={RESERVATION}
        hourCycle={24}
        locale="en-US"
        today={plainDate(2026, 9, 10)}
      />
    </Field>
  );
}
