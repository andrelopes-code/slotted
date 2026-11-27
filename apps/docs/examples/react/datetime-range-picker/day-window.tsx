import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeRangePickerDayWindow() {
  return (
    <Field>
      <FieldLabel>Warehouse visit</FieldLabel>
      <DateTimeRangePicker
        defaultValue={{
          start: plainDateTime(plainDate(2026, 9, 14), plainTime(9)),
          end: plainDateTime(plainDate(2026, 9, 16), plainTime(16, 30)),
        }}
        hourCycle={24}
        locale="en-US"
        maxTime={plainTime(18)}
        minTime={plainTime(8)}
        step={1800}
        today={plainDate(2026, 9, 10)}
      />
      <FieldDescription>Receiving is open from 08:00 to 18:00, in half hours.</FieldDescription>
    </Field>
  );
}
