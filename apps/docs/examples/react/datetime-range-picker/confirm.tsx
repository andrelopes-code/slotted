import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const RUN = {
  start: plainDateTime(plainDate(2026, 9, 14), plainTime(17)),
  end: plainDateTime(plainDate(2026, 9, 17), plainTime(10, 30)),
};

export default function DateTimeRangePickerConfirm() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Applied with a button</FieldLabel>
        <DateTimeRangePicker
          defaultValue={RUN}
          hourCycle={24}
          locale="en-US"
          today={plainDate(2026, 9, 10)}
        />
      </Field>
      <Field>
        <FieldLabel>Written on every change</FieldLabel>
        <DateTimeRangePicker
          confirm={false}
          defaultValue={RUN}
          hourCycle={24}
          locale="en-US"
          today={plainDate(2026, 9, 10)}
        />
      </Field>
    </Stack>
  );
}
