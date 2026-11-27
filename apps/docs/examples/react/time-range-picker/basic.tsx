import { Field, FieldLabel } from '@slotted/react/field';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

export default function TimeRangePickerBasic() {
  return (
    <Field>
      <FieldLabel>Dock appointment</FieldLabel>
      <TimeRangePicker
        defaultValue={{ start: plainTime(9), end: plainTime(11, 45) }}
        hourCycle={24}
        referenceTime={plainTime(8, 20)}
      />
    </Field>
  );
}
