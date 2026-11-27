import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const TODAY = plainDate(2026, 9, 10);
const DAY = plainDate(2026, 9, 14);
const NEXT = plainDate(2026, 9, 17);

export default function DateTimeRangePickerFormat() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>12-hour clock</FieldLabel>
        <DateTimeRangePicker
          defaultValue={{
            start: plainDateTime(DAY, plainTime(17)),
            end: plainDateTime(NEXT, plainTime(10, 30)),
          }}
          hourCycle={12}
          locale="en-US"
          today={TODAY}
        />
      </Field>
      <Field>
        <FieldLabel>Whole hours</FieldLabel>
        <DateTimeRangePicker
          defaultValue={{
            start: plainDateTime(DAY, plainTime(17)),
            end: plainDateTime(NEXT, plainTime(10)),
          }}
          granularity="hour"
          hourCycle={24}
          locale="en-US"
          today={TODAY}
        />
      </Field>
      <Field>
        <FieldLabel>To the second</FieldLabel>
        <DateTimeRangePicker
          defaultValue={{
            start: plainDateTime(DAY, plainTime(17, 0, 30)),
            end: plainDateTime(NEXT, plainTime(10, 30, 45)),
          }}
          granularity="second"
          hourCycle={24}
          locale="en-US"
          today={TODAY}
        />
      </Field>
    </Stack>
  );
}
