import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);

export default function TimeRangePickerOpenEnd() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Shift starting at 09:00</FieldLabel>
        <TimeRangePicker
          defaultPosition="end"
          defaultValue={{ start: plainTime(9), end: null }}
          hourCycle={24}
          referenceTime={NOW}
        />
        <FieldDescription>The panel opens on the end, which completes the run.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Deliveries until 17:00</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: null, end: plainTime(17) }}
          hourCycle={24}
          referenceTime={NOW}
        />
      </Field>
    </Stack>
  );
}
