import { DateTimeRangePicker } from '@slotted/react/datetime-range-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const at = (day: number, hour: number, minute = 0) =>
  plainDateTime(plainDate(2026, 9, day), plainTime(hour, minute));

const PRESETS = [
  { label: 'Weekend', value: { start: at(18, 18), end: at(20, 20) } },
  { label: 'Next 24 hours', value: () => ({ start: at(10, 12), end: at(11, 12) }) },
  { label: 'Next week', value: { start: at(21, 9), end: at(25, 17) } },
];

export default function DateTimeRangePickerShortcuts() {
  return (
    <Field>
      <FieldLabel>Dock booking</FieldLabel>
      <DateTimeRangePicker
        defaultValue={{ start: at(14, 8), end: at(15, 8) }}
        durations={[43200, 86400, 259200, 604800]}
        hourCycle={24}
        locale="en-US"
        presets={PRESETS}
        today={plainDate(2026, 9, 10)}
      />
    </Field>
  );
}
