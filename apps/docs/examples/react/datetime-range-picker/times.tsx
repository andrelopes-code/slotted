import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SLOTS = [plainTime(8), plainTime(10, 30), plainTime(14), plainTime(17)];

export default function DateTimeRangePickerTimes() {
  return (
    <Field>
      <FieldLabel>Driver shift</FieldLabel>
      <DateTimeRangePicker
        defaultValue={{
          start: plainDateTime(plainDate(2026, 9, 14), plainTime(8)),
          end: plainDateTime(plainDate(2026, 9, 15), plainTime(14)),
        }}
        hourCycle={24}
        locale="en-US"
        options={SLOTS}
        today={plainDate(2026, 9, 10)}
      />
      <FieldDescription>Shifts start and end at 08:00, 10:30, 14:00 or 17:00.</FieldDescription>
    </Field>
  );
}
